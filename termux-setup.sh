#!/data/data/com.termux/files/usr/bin/bash
set -e

echo "PERAMIHO BOT - Termux setup"
pkg update -y
pkg upgrade -y
pkg install nodejs-lts git -y

if [ ! -f package.json ]; then
  echo "Run this script from the bot repository directory."
  exit 1
fi

npm install
echo "Setup complete. Start the bot with: npm start"
