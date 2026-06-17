import Cookies from "js-cookie";

const EMAIL_COOKIE = "node.pass";
const TTL_MINUTES = 10;

const baseOptions: Cookies.CookieAttributes = {
    secure: true,
    sameSite: "strict",
};

// Save Email Token
export const setEmailTokens = (jti: string) => {
    const expiresAt = new Date(Date.now() + TTL_MINUTES * 60 * 1000);

    Cookies.set(EMAIL_COOKIE, jti, {
        ...baseOptions,
        expires: expiresAt,
    });
};

// Get Email Token
export const getEmailToken = (): string | undefined => Cookies.get(EMAIL_COOKIE);

// Clear Email Token
export const clearEmailToken = () => {
    Cookies.remove(EMAIL_COOKIE, baseOptions);
};



