import { createDecipheriv, createHash } from 'node:crypto';

const SALT_HEADER = 'Salted__';

const deriveKeyAndIv = (passphrase: string, salt: Buffer) => {
  let block = Buffer.alloc(0);
  let derived = Buffer.alloc(0);
  while (derived.length < 48) {
    block = createHash('md5')
      .update(Buffer.concat([block, Buffer.from(passphrase, 'utf8'), salt]))
      .digest();
    derived = Buffer.concat([derived, block]);
  }
  return { key: derived.subarray(0, 32), iv: derived.subarray(32, 48) };
};

/**
 * Reads links shared before greetingToken existed. Those hold one CryptoJS
 * passphrase ciphertext per field, so this keeps its MD5 key derivation for
 * decryption only. Returns null when the text cannot be read.
 */
export const decryptLegacyText = (encryptedText: string): string | null => {
  const passphrase = process.env.SECRET_PASSPHRASE;
  if (!passphrase) {
    throw new Error('SECRET_PASSPHRASE is not set');
  }
  const data = Buffer.from(
    encryptedText
      .replace(/xMl3Jk/g, '+')
      .replace(/Por21Ld/g, '/')
      .replace(/Ml32/g, '='),
    'base64',
  );
  if (data.toString('latin1', 0, 8) !== SALT_HEADER || data.length < 32) {
    return null;
  }
  const { key, iv } = deriveKeyAndIv(passphrase, data.subarray(8, 16));
  try {
    const decipher = createDecipheriv('aes-256-cbc', key, iv);
    const plain = Buffer.concat([
      decipher.update(data.subarray(16)),
      decipher.final(),
    ]);
    return new TextDecoder('utf-8', { fatal: true }).decode(plain);
  } catch {
    return null;
  }
};
