import crypto from "crypto";
import { ValueTransformer } from "typeorm";

const ALGORITHM = "aes-256-gcm";

const encryptionKey = (): Buffer => Buffer.from(process.env.CREDENTIALS_ENCRYPTION_KEY!, "base64");

export const encryptionTransformer: ValueTransformer = {
  to(plain: string): string {
    const iv = crypto.randomBytes(12);
    const cipher = crypto.createCipheriv(ALGORITHM, encryptionKey(), iv);
    const encrypted = Buffer.concat([cipher.update(plain, "utf8"), cipher.final()]);

    return [iv, cipher.getAuthTag(), encrypted].map((part) => part.toString("base64")).join(".");
  },

  from(stored: string): string {
    const [iv, authTag, encrypted] = stored.split(".").map((part) => Buffer.from(part, "base64"));
    const decipher = crypto.createDecipheriv(ALGORITHM, encryptionKey(), iv);
    decipher.setAuthTag(authTag);

    return Buffer.concat([decipher.update(encrypted), decipher.final()]).toString("utf8");
  },
};
