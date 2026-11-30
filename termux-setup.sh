#!/data/data/com.termux/files/usr/bin/bash
set -euo pipefail

echo "PERAMIHO BOT - Termux preparation"
if [ ! -f package.json ]; then
  echo "ERROR: Run this script from the repository root (the directory containing package.json)."
  exit 1
fi

pkg update -y
pkg upgrade -y
pkg install nodejs-lts git -y

echo "Node:"
node --version
echo "npm:"
npm --version

echo "Installing dependencies..."
npm install

echo
echo "Preparation finished. Start with: npm start"
echo "Stop the running bot with Ctrl+C."
