/**
 * Password hashing (issue #4). Node.js runtime only — do not import into Edge
 * middleware. Uses bcrypt with a cost factor of 12.
 */
import bcrypt from "bcryptjs";

const BCRYPT_COST = 12;

export function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, BCRYPT_COST);
}

export function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}
