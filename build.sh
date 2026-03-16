#!/usr/bin/env bash
set -e

# Define version
VERSION=$1
if [ -z "$VERSION" ]; then
  echo "Usage: ./build.sh <version>"
  echo "Example: ./build.sh 1.0.0"
  exit 1
fi

APP_NAME=gimi                # binary name
OUT_DIR=npm/bin       # output folder
MAIN_PATH=./                 # or ./cmd/gimi if you use that

# Clean output directory
rm -rf "$OUT_DIR"
mkdir -p "$OUT_DIR"

build() {
  OS=$1
  ARCH=$2
  EXT=$3

  OUTPUT="$OUT_DIR/${APP_NAME}-${OS}-${ARCH}${EXT}"

  echo "→ Building $OUTPUT"

  GOOS=$OS GOARCH=$ARCH CGO_ENABLED=0 \
    go build -ldflags "-s -w -X main.Version=$VERSION" \
    -o "$OUTPUT" "$MAIN_PATH"
}

# macOS
build darwin amd64 ""
build darwin arm64 ""

# Linux
build linux amd64 ""
build linux arm64 ""

# Windows
build windows amd64 ".exe"

# Update package.json version
echo "Updating package.json version to $VERSION..."
node -e "let pkg=require('./npm/package.json'); pkg.version='$VERSION'; require('fs').writeFileSync('./npm/package.json', JSON.stringify(pkg, null, 2));"

echo "✅ All binaries generated in $OUT_DIR"
echo "To publish, run:"
echo "  cd npm"
echo "  npm publish"
