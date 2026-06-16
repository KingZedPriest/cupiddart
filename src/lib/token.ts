import Cookies from "js-cookie";

const EMAIL_COOKIE = "node.pass";

const COOKIE_NAME = "client.hint";
const TTL_MINUTES = 30;

const ADMIN_COOKIE_NAME = "node.idx";
const TTL_DAY = 1;

const baseOptions: Cookies.CookieAttributes = {
    secure: true,
    sameSite: "strict",
};

// Save Email Token
export const setEmailTokens = (accessToken: string) => {
    const expiresAt = new Date(Date.now() + TTL_MINUTES * 60 * 1000);

    Cookies.set(EMAIL_COOKIE, accessToken, {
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



// Save User Token
export const setTokens = (accessToken: string) => {

    Cookies.set(COOKIE_NAME, accessToken, {
        ...baseOptions,
        expires: TTL_DAY,
    });
};

// Get User Token
export const getToken = (): string | undefined => Cookies.get(COOKIE_NAME);

// Clear User Token
export const clearToken = () => {
    Cookies.remove(COOKIE_NAME, baseOptions);
};



// Save Admin Tokens
export const setAdminTokens = (accessToken: string) => {

    Cookies.set(ADMIN_COOKIE_NAME, accessToken, {
        ...baseOptions,
        expires: TTL_DAY,
    });
};

// Get Admin Tokens
export const getAdminToken = (): string | undefined => Cookies.get(ADMIN_COOKIE_NAME);

// Clear Tokens
export const clearAdminTokens = () => {
    Cookies.remove(ADMIN_COOKIE_NAME, baseOptions);
};



