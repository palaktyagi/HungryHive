import crypto from "crypto"

const sKey=crypto.randomBytes(32).toString("hex");

export {
    sKey as secretKey
};