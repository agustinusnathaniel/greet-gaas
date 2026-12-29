import {
  createCipheriv,
  createDecipheriv,
  randomBytes,
  scryptSync,
} from 'node:crypto';
import type { OccasionsKeyType } from 'lib/components/GreetingsTemplates/types';

export type Greeting = {
  occasion: OccasionsKeyType;
  name: string;
  message: string | null;
  from: string | null;
};

const IV_LENGTH = 12;
const TAG_LENGTH = 16;

let cachedKey: Buffer | undefined;

const getKey = () => {
  if (!cachedKey) {
    const passphrase = process.env.SECRET_PASSPHRASE;
    if (!passphrase) {
      throw new Error('SECRET_PASSPHRASE is not set');
    }
    // Changing the salt or key length invalidates every link shared so far.
    cachedKey = scryptSync(passphrase, 'gaas-greeting-v1', 32);
  }
  return cachedKey;
};

export const sealGreeting = (greeting: Greeting) => {
  const iv = randomBytes(IV_LENGTH);
  const cipher = createCipheriv('aes-256-gcm', getKey(), iv);
  return Buffer.concat([
    iv,
    cipher.update(JSON.stringify(greeting), 'utf8'),
    cipher.final(),
    cipher.getAuthTag(),
  ]).toString('base64url');
};

/** Returns null when the token was truncated, altered, or never ours. */
export const openGreeting = (token: string): Greeting | null => {
  const key = getKey();
  const data = Buffer.from(token, 'base64url');
  if (data.length <= IV_LENGTH + TAG_LENGTH) {
    return null;
  }
  const decipher = createDecipheriv(
    'aes-256-gcm',
    key,
    data.subarray(0, IV_LENGTH),
    { authTagLength: TAG_LENGTH },
  );
  decipher.setAuthTag(data.subarray(-TAG_LENGTH));
  try {
    const plain = Buffer.concat([
      decipher.update(data.subarray(IV_LENGTH, -TAG_LENGTH)),
      decipher.final(),
    ]);
    return JSON.parse(plain.toString('utf8'));
  } catch {
    return null;
  }
};
