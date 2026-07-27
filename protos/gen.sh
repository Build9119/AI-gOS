#!/bin/bash
set -euo pipefail

PROTOS_DIR="$(cd "$(dirname "$0")" && pwd)"
OUT_DIR="${PROTOS_DIR}/gen"

rm -rf "${OUT_DIR}"
mkdir -p "${OUT_DIR}"

export PATH="${PATH}:${HOME}/go/bin"

protoc \
  --proto_path="${PROTOS_DIR}" \
  --go_out="${OUT_DIR}" \
  --go_opt=paths=source_relative \
  --go-grpc_out="${OUT_DIR}" \
  --go-grpc_opt=paths=source_relative \
  "${PROTOS_DIR}"/ai-gos/v1/*.proto

echo "Generated protobuf Go code in ${OUT_DIR}"
