#!/bin/sh
# Builds dist/gmail-dock-badge-<version>.zip for the Chrome Web Store.
set -e
cd "$(dirname "$0")"
v=$(sed -n 's/.*"version": *"\([^"]*\)".*/\1/p' extension/manifest.json)
mkdir -p dist
rm -f "dist/gmail-dock-badge-$v.zip"
(cd extension && zip -qr "../dist/gmail-dock-badge-$v.zip" . -x '.*')
echo "dist/gmail-dock-badge-$v.zip"
