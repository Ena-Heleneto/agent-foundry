#!/usr/bin/env bash
set -euo pipefail

report="$(mktemp)"
trap 'rm -f -- "$report"' EXIT

run_node_tests() {
  local test_file
  for test_file in "$@"; do
    if [[ ! -f "$test_file" ]]; then
      printf '缺少发布测试文件 %s\n' "$test_file" >&2
      return 1
    fi
  done

  node --test --test-reporter=tap "$@" | tee "$report"
  grep -Eq '^# pass [1-9][0-9]*$' "$report"
  grep -qx '# skipped 0' "$report"
  grep -qx '# todo 0' "$report"
}

printf '%s\n' '按环境选择与构建归档'
run_node_tests tests/distribution/{collection-mode,vite-mode,runner-archive}.test.mjs

printf '%s\n' '安装器选包'
run_node_tests tests/distribution/hidden-contract.test.mjs

printf '%s\n' '隔离连续发布'
python3 -B tests/distribution/test_release_upload.py
