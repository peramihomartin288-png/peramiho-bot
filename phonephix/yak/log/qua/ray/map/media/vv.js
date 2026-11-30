'use strict';

const {
    downloadMediaMessage
} = require('../../../../../../../bot/baileys').get();

function unwrapViewOnce(message) {
    if (!message) return message;
    if (message.viewOnceMessageV2) return message.viewOnceMessageV2.message;
    if (message.viewOnceMessage) return message.viewOnceMessage.message;
    if (message.ephemeralMessage) return unwrapViewOnce(message.ephemeralMessage.message);
    return message;
}

module.exports = {
    name: 'vv',
    aliases: ['viewonce', 'reveal'],
    category: 'media',
    description: 'Download and resend normal replied media',
    usage: '.vv',
    ownerOnly: false,
    groupOnly: false,
    privateOnly: false,
    adminOnly: false,
    botAdminOnly: false,
    cooldown: 0,

    async run(ctx) {
        const { sock, msg, from } = ctx;

        try {
            const contextInfo = msg.message?.extendedTextMessage?.contextInfo;
            const quoted = contextInfo?.quotedMessage;

            if (!quoted) {
                return await sock.sendMessage(from, { text: '❌ *Please reply to a View Once message.*' }, { quoted: msg });
            }

            const targetMessage = {
                key: {
                    remoteJid: from,
                    id: contextInfo?.stanzaId,
                    participant: contextInfo?.participant
                },
                message: unwrapViewOnce(quoted)
            };

            const buffer = await downloadMediaMessage(
                targetMessage,
                'buffer',
                {},
                { logger: console }
            );

            if (!buffer || !buffer.length) {
                throw new Error('Media download returned empty data.');
            }

            const unwrapped = unwrapViewOnce(quoted);

            if (unwrapped.imageMessage) {
                await sock.sendMessage(from, { image: buffer, caption: '✅ *View Once Revealed*' }, { quoted: msg });
            } else if (unwrapped.videoMessage) {
                await sock.sendMessage(from, { video: buffer, caption: '✅ *View Once Revealed*' }, { quoted: msg });
            } else {
                await sock.sendMessage(from, { text: '❌ *Unsupported media type.*' }, { quoted: msg });
            }

        } catch (err) {
            console.error('[VV ERROR]', err);
            await sock.sendMessage(from, { text: '❌ Failed to reveal: ' + err.message }, { quoted: msg });
        }
    }
};
