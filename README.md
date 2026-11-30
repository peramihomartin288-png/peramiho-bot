# PERAMIHO BOT

WhatsApp bot project. This branch is being prepared for a **Termux (Android) local run**; it is not a VPS deployment branch.

> This branch is a work-in-progress Termux preparation. The underlying WhatsApp library and third-party dependencies may change or stop working, and this project cannot guarantee uninterrupted operation or compatibility with WhatsApp.

## Termux setup

1. Install Termux from a trusted source (F-Droid or the official Termux GitHub releases; avoid outdated Play Store builds).
2. Open Termux and run:

```sh
pkg update && pkg upgrade -y
pkg install nodejs-lts git -y
git clone https://github.com/peramihomartin288-png/peramiho-bot.git
cd peramiho-bot
npm install
npm start
```

3. Follow the bot's pairing prompt, if one appears, and use WhatsApp's **Linked Devices** flow.
4. To start again later:

```sh
cd peramiho-bot
npm start
```

## Notes

- Keep Termux open while the process runs. Android battery/background restrictions may interrupt it.
- Do not expose pairing codes, auth/session files, or backups. Anyone with session data may be able to access your WhatsApp account.
- This branch does not make or guarantee automatic channel-follow actions. Manage channel subscriptions in WhatsApp yourself.
- The bot's protected/integrity-checked files have not been altered as part of this branch's documentation-only preparation.
- The logo image provided in chat could not be uploaded to the repository in this step; place it in `assets/peramiho-bot.png` and update the image reference once the file is available.

