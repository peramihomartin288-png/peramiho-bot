#!/data/data/com.termux/files/usr/bin/bash
set -u
echo "=== PERAMIHO BOT Termux diagnostic ==="
echo "Platform: $(uname -a)"
echo "Architecture: $(uname -m)"
command -v node >/dev/null 2>&1 || { echo "ERROR: Node.js missing; install nodejs-lts"; exit 1; }
command -v npm >/dev/null 2>&1 || { echo "ERROR: npm missing"; exit 1; }
node -e 'console.log("Node:",process.version,"platform:",process.platform,"arch:",process.arch)'
npm --version
if [ ! -f package.json ]; then echo "ERROR: package.json missing; run in repository root"; exit 1; fi
node -e 'const p=require("./package.json"); console.log("Project:",p.name); console.log("Node requirement:",p.engines?.node||"not specified")'
echo "Disk space:"
df -h .
echo "Writable data test:"
mkdir -p data && f=data/.termux-test-$$ && touch "$f" && rm "$f" && echo "OK: data directory is writable"
echo "Dependency status:"
if [ -d node_modules ]; then echo "node_modules exists"; else echo "node_modules missing; run npm install"; fi
echo "=== Diagnostic complete. This does not start the WhatsApp bot. ==="
