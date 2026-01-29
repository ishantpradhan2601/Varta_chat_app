const CryptoJS = require("crypto-js");

const encryptMessage = (message) => {
    return CryptoJS.AES.encrypt(message, process.env.ENCRYPTION_KEY).toString();
};

const decryptMessage = (encryptedMessage) => {
    const bytes = CryptoJS.AES.decrypt(encryptedMessage, process.env.ENCRYPTION_KEY);
    return bytes.toString(CryptoJS.enc.Utf8);
};

module.exports = { encryptMessage, decryptMessage };
