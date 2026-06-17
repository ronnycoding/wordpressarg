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

/**
 * A valid bcrypt hash (of a random string) generated with the SAME cost factor
 * as real hashes. Use it as the comparison target when a user is not found, so
 * login response time is independent of account existence (timing-attack /
 * user-enumeration mitigation). Computed once at module load so it stays in
 * sync with BCRYPT_COST automatically.
 */
export const DUMMY_PASSWORD_HASH = bcrypt.hashSync(
  "__no_such_user__",
  BCRYPT_COST,
);
