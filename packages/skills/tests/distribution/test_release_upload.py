"""在同一环回对象存储中执行现行定版、读表、组装与上传步骤。"""

import hashlib
import io
import json
import os
import subprocess
import tarfile
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from shutil import copytree, which
from tempfile import TemporaryDirectory
from threading import Thread
from urllib.parse import parse_qs, urlsplit
from urllib.request import urlopen

ROOT = Path(__file__).resolve().parents[4]
BUCKET = "foundry-release-fixture"
TABLE = "release.json"
ENTRY = "install.sh"
DOWNLOAD_BASE = "https://downloads.example.com/skills"


def digest(body):
    """对照发布记录中的归档原字节摘要。"""
    return hashlib.sha256(body).hexdigest()


def etag(body):
    """提供用于条件写入的模拟对象标识。"""
    return f'"{digest(body)}"'


def archive_key(version):
    """返回该发布版本对应的固定对象键。"""
    return f"release/{version}/skills.tar.gz"


class ObjectStore(BaseHTTPRequestHandler):
    """按同一桶保存对象，观察真实 AWS CLI 的请求和条件。"""

    protocol_version = "HTTP/1.1"

    def log_message(self, *_args):
        """只保留验收结果。"""

    def reply(self, status, body=b"", *, token=None, xml=False):
        """写出带长度、对象标识及错误正文的受控响应。"""
        self.send_response(status)
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Content-Type", "application/xml" if xml else "application/octet-stream")
        self.send_header("Connection", "close")
        if token is not None:
            self.send_header("ETag", token)
        self.end_headers()
        self.wfile.write(body)

    def s3_error(self, status, code):
        """以 S3 错误码区分冲突、缺失和服务错误。"""
        self.reply(status, f"<Error><Code>{code}</Code><Message>fixture</Message></Error>".encode(), xml=True)

    def key(self):
        """识别当前独占测试桶内的请求。"""
        prefix = f"/{BUCKET}/"
        path = urlsplit(self.path).path
        assert path.startswith(prefix), path
        return path[len(prefix):]

    def do_GET(self):
        """提供前缀查询和实际对象读取。"""
        url = urlsplit(self.path)
        query = parse_qs(url.query)
        if query.get("list-type") == ["2"]:
            assert url.path == f"/{BUCKET}" and query.get("prefix") == [TABLE], self.path
            self.server.requests.append(("LIST", TABLE))
            if self.server.read_error:
                self.s3_error(403, "AccessDenied")
                return
            contents = f"<Contents><Key>{TABLE}</Key></Contents>" if TABLE in self.server.objects else ""
            self.reply(200, (
                '<ListBucketResult xmlns="http://s3.amazonaws.com/doc/2006-03-01/">'
                f"<IsTruncated>false</IsTruncated>{contents}</ListBucketResult>"
            ).encode(), xml=True)
            return

        key = self.key()
        self.server.requests.append(("GET", key))
        body = self.server.objects.get(key)
        if body is None:
            self.s3_error(404, "NoSuchKey")
            return
        self.reply(200, body, token=etag(body))

    def do_PUT(self):
        """校验必要的对象条件，成功时原样保留请求字节。"""
        key = self.key()
        body = self.rfile.read(int(self.headers["Content-Length"]))
        self.server.requests.append(("PUT", key))
        if self.server.fail_key == key:
            self.s3_error(503, "ServiceUnavailable")
            return
        if key == TABLE and self.server.concurrent_table is not None:
            self.server.objects[TABLE] = self.server.concurrent_table
            self.server.concurrent_table = None

        previous = self.server.objects.get(key)
        if key == ENTRY:
            assert self.headers.get("If-Match") is None and self.headers.get("If-None-Match") is None
        elif key != TABLE or previous is None:
            assert self.headers.get("If-None-Match") == "*"
        elif self.headers.get("If-None-Match") is None:
            assert self.headers.get("If-Match") is not None

        required = self.headers.get("If-Match")
        if (self.headers.get("If-None-Match") == "*" and previous is not None) or (
            required is not None and (previous is None or required != etag(previous))
        ):
            self.s3_error(412, "PreconditionFailed")
            return

        self.server.objects[key] = body
        self.reply(200, token=etag(body))


def workflow_steps():
    """解析 Actions 实际执行的两个可复用工作流。"""
    return json.loads(subprocess.check_output(
        [
            "node", "--input-type=module", "-e",
            """
              import { readFileSync } from 'node:fs'
              import { parse } from 'yaml'
              process.stdout.write(JSON.stringify(process.argv.slice(1).map(
                file => parse(readFileSync(file, 'utf8'))
              )))
            """,
            *[str(ROOT / ".github/workflows" / name) for name in (
                "skills-job-prepare-release.yml", "skills-job-upload.yml",
            )],
        ],
        cwd=ROOT / "packages/skills",
    ))


def fixture_artifact(directory, version, package_version):
    """构造真实 gzip tar 及构建接口交付的外层文件。"""
    core = directory / "core"
    core.mkdir(parents=True)
    body = f"本次技能内容 {package_version}\n".encode()
    member = tarfile.TarInfo("skill/fixture/example/SKILL.md")
    member.size = len(body)
    with tarfile.open(core / "payload.gz", "w:gz") as archive:
        archive.addfile(member, io.BytesIO(body))
    (core / ENTRY).write_text(f"#!/bin/bash\n# 安装入口 {package_version}\n", encoding="utf8")
    (core / "VERSION.JSON").write_text(json.dumps({
        "packageVersion": package_version,
        "releaseTimestamp": version,
        "sha256": digest((core / "payload.gz").read_bytes()),
    }), encoding="utf8")
    return directory


def run(step, runner, values, *, cwd=None, status=0):
    """按 GitHub Actions 的 Bash 失败语义运行实际脚本并读取输出。"""
    output = runner / "GITHUB_OUTPUT"
    output.write_text("", encoding="utf8")
    literals = {key: str(value) for key, value in step.get("env", {}).items() if not isinstance(value, str) or "${{" not in value}
    result = subprocess.run(
        ["bash", "--noprofile", "--norc", "-eo", "pipefail", "-c", step["run"]],
        cwd=cwd or runner, text=True, capture_output=True, check=False, timeout=15,
        env={
            "PATH": os.environ["PATH"], "RUNNER_TEMP": str(runner), "GITHUB_OUTPUT": str(output),
            "AWS_CONFIG_FILE": os.devnull, "AWS_SHARED_CREDENTIALS_FILE": os.devnull,
            **literals, **values,
        },
    )
    assert result.returncode == status, (step["name"], result.returncode, result.stdout, result.stderr)
    return dict(line.split("=", 1) for line in output.read_text(encoding="utf8").splitlines())


def publish(prepare, upload, server, run_directory, artifact, *, status=0, read_error=False):
    """连接两个实际 Bash job，复用同一构建制品与步骤输出。"""
    artifact_name = prepare[0]["with"]["name"]
    assert upload[0]["with"]["name"] == artifact_name == "skills-build-dist"
    prepare_dir, upload_dir = (run_directory / stage for stage in ("prepare", "upload"))
    for directory in (prepare_dir, upload_dir):
        copytree(artifact, directory / artifact_name)

    prepared = run(prepare[1], prepare_dir, {"DOWNLOAD_BASE": DOWNLOAD_BASE}, cwd=prepare_dir / artifact_name / "core")
    record = json.loads(prepared["versionJson"])
    s3 = {
        "R2_ACCOUNT_ID": "fixture", "R2_BUCKET_NAME": BUCKET,
        "AWS_ENDPOINT_URL_S3": f"http://127.0.0.1:{server.server_port}",
        "AWS_ACCESS_KEY_ID": "fixture", "AWS_SECRET_ACCESS_KEY": "fixture",
    }
    steps = {step["id"]: step for step in upload if "id" in step}
    source = run(steps["check-release-table"], upload_dir, s3, status=254 if read_error else 0)
    if read_error:
        return record
    missing = source["source_missing"]
    branch = "create-release-table" if missing == "true" else "download-release-table"
    assert steps[branch]["if"] == f"steps.check-release-table.outputs.source_missing == '{missing}'"
    base = run(steps[branch], upload_dir, s3)
    table = run(steps["generate-release-table"], upload_dir, {
        "SOURCE_TABLE_PATH": base["path"], "VERSION_JSON": prepared["versionJson"],
    })
    staged = run(steps["assemble-release-files"], upload_dir, {
        "ARCHIVE_KEY": archive_key(record["version"]), "RELEASE_TABLE_PATH": table["path"],
    }, cwd=upload_dir / artifact_name / "core")
    assert staged["archive_key"] == archive_key(record["version"])
    run(upload[-1], upload_dir, {
        **s3, "ARCHIVE_KEY": staged["archive_key"], "SOURCE_MISSING": missing, "SOURCE_ETAG": base.get("source_etag", ""),
    }, cwd=staged["path"], status=status)
    return record


def get(server, key):
    """在验收阶段独立读取桶内对象。"""
    with urlopen(f"http://127.0.0.1:{server.server_port}/{BUCKET}/{key}", timeout=5) as response:
        return response.read()


def verify():
    """验证同一桶先后登记两版及失败路径。"""
    assert which("aws"), "连续发布回归需要 PATH 中的 AWS CLI v2"
    prepare, upload = workflow_steps()
    prepare = prepare["jobs"]["prepare-release"]["steps"]
    upload = upload["jobs"]["upload"]["steps"]
    with TemporaryDirectory(prefix="foundry-test-release-") as scratch, ThreadingHTTPServer(("127.0.0.1", 0), ObjectStore) as server:
        root = Path(scratch)
        server.objects, server.requests = {}, []
        server.read_error, server.fail_key, server.concurrent_table = False, None, None
        worker = Thread(target=server.serve_forever, daemon=True)
        worker.start()
        try:
            first_artifact = fixture_artifact(root / "first", "20261201T010000000Z", "0.2.0")
            second_artifact = fixture_artifact(root / "second", "20261201T020000000Z", "0.1.0")
            published = []
            for artifact in (first_artifact, second_artifact):
                server.requests.clear()
                record = publish(prepare, upload, server, root / f"publish-{artifact.name}", artifact)
                key = archive_key(record["version"])
                expected_reads = [("LIST", TABLE)] + ([("GET", TABLE)] if published else [])
                assert server.requests == expected_reads + [("PUT", key), ("PUT", ENTRY), ("PUT", TABLE)], server.requests
                archive = get(server, key)
                assert archive == (artifact / "core/payload.gz").read_bytes()
                assert (record["bytes"], record["sha256"], record["url"]) == (len(archive), digest(archive), f"{DOWNLOAD_BASE}/{key}")
                assert get(server, ENTRY) == (artifact / "core" / ENTRY).read_bytes()
                published.insert(0, record)
                assert json.loads(get(server, TABLE)) == published
                print(f"{artifact.name} 发布与独立读取通过", flush=True)

            first_key = archive_key(published[1]["version"])
            assert get(server, first_key) == (first_artifact / "core/payload.gz").read_bytes()
            previous_table = get(server, TABLE)

            server.requests.clear()
            publish(prepare, upload, server, root / "duplicate", first_artifact, status=254)
            assert server.requests == [("LIST", TABLE), ("GET", TABLE), ("PUT", first_key)]
            assert get(server, TABLE) == previous_table and get(server, first_key) == (first_artifact / "core/payload.gz").read_bytes()
            print("固定归档冲突终止", flush=True)

            server.requests.clear()
            failing = fixture_artifact(root / "failing", "20261201T030000000Z", "0.3.0")
            server.fail_key = ENTRY
            record = publish(prepare, upload, server, root / "write-error", failing, status=254)
            assert server.requests == [("LIST", TABLE), ("GET", TABLE), ("PUT", archive_key(record["version"])), ("PUT", ENTRY)]
            assert get(server, TABLE) == previous_table
            server.fail_key = None
            print("中途写入失败，版本表保留且请求无重试", flush=True)

            server.requests.clear()
            server.concurrent_table = json.dumps(published, indent=2).encode()
            concurrent_table = server.concurrent_table
            racing = fixture_artifact(root / "racing", "20261201T040000000Z", "0.4.0")
            record = publish(prepare, upload, server, root / "race", racing, status=254)
            assert server.requests == [("LIST", TABLE), ("GET", TABLE), ("PUT", archive_key(record["version"])), ("PUT", ENTRY), ("PUT", TABLE)]
            assert get(server, TABLE) == concurrent_table
            print("源 ETag 变化时保留竞争方写入的版本表", flush=True)

            server.requests.clear()
            server.read_error = True
            publish(prepare, upload, server, root / "read-error", racing, read_error=True)
            assert server.requests == [("LIST", TABLE)]
            print("读表失败时没有写入", flush=True)
        finally:
            server.shutdown()
            worker.join()


if __name__ == "__main__":
    verify()
