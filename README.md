# PERAMIHO BOT

This branch is a Termux/Android portability work-in-progress. It has **not yet been validated on a real Android device**, and its dependencies or WhatsApp integration may fail on Termux.

## Install in Termux

Install Termux from its official source, then:

```sh
pkg update && pkg upgrade -y
pkg install nodejs-lts git -y
git clone -b termux-peramiho-support https://github.com/peramihomartin288-png/peramiho-bot.git
cd peramiho-bot
npm install
npm start
```

Use the WhatsApp Linked Devices process only for an account you control. Keep the session/auth files private; they can grant access to your WhatsApp account.

## Restart later

```sh
cd peramiho-bot
npm start
```

## Termux limitations

- Keep Termux running and exempt it from battery optimization if Android offers that setting. Android may still stop background processes.
- Termux local file storage is used by this project; no MongoDB/VPS is required by its file database.
- Some optional media tools or native dependencies may not work on Android. If `npm install` fails, save the exact error output and do not delete auth/session files.
- This branch is a portability preparation, not a tested/released replacement. The core bot code and integrity-protected files have not been rewritten here.
- Channel subscriptions should be managed explicitly by the account owner in WhatsApp; this branch does not perform automatic channel-follow actions.

## Project identity

PERAMIHO BOT. The repository logo file has not been added in this update because the supplied chat image was not available as a binary file to the GitHub write operation.


## Diagnose Termux environment before startup

Run the environment check from the repository root:

```sh
bash termux-diagnostic.sh
```

This checks basic platform, Node/npm, disk and data-directory writeability. It does not start the bot or validate WhatsApp connectivity.
