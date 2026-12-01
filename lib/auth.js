import { SignJWT, jwtVerify } from "jose";

function getSecret() {
  const key = process.env.JWT_SECRET || process.env.NEXTAUTH_SECRET || "spiderman-portfolio-secret";
  return new TextEncoder().encode(key);
}

export async function signAdminToken(payload) {
  return new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("24h")
    .sign(getSecret());
}

export async function verifyAdminToken(token) {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, getSecret());
    return payload;
  } catch {
    return null;
  }
}

export async function requireAdmin(request) {
  const token = request.cookies.get("admin_token")?.value;
  return verifyAdminToken(token);
}
