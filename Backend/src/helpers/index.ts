import crypto from "crypto"

const secret = process.env.SECRET as string

export const randomString = () => crypto.randomBytes(128).toString('base64');

export const authentication =(salt: string, password: string) => {
    return crypto.createHmac("sha256",[salt, password].join('/')).update(secret).digest('hex');
}
    