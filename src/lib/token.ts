import Cookies from "js-cookie";

const COOKIE_NAME = "client.hint";
const TTL_MINUTES = 30;

const ADMIN_COOKIE_NAME = "node.idx";
const ADMIN_TTL = 1;

const baseOptions: Cookies.CookieAttributes = {
    secure: true,
    sameSite: "strict",
};

export const setTokens = (accessToken: string) => {
    const expiresAt = new Date(Date.now() + TTL_MINUTES * 60 * 1000);

    Cookies.set(COOKIE_NAME, accessToken, {
        ...baseOptions,
        expires: expiresAt,
    });
};

export const getToken = (): string | undefined => Cookies.get(COOKIE_NAME);

export const clearToken = () => {
    Cookies.remove(COOKIE_NAME, baseOptions);
};


// Save Admin Token
export const setAdminTokens = (accessToken: string) => {

    Cookies.set(ADMIN_COOKIE_NAME, accessToken, {
        ...baseOptions,
        expires: ADMIN_TTL,
    });
};

// Get admin token
export const getAdminToken = (): string | undefined => Cookies.get(ADMIN_COOKIE_NAME);

// Clear tokens
export const clearAdminTokens = () => {
    Cookies.remove(ADMIN_COOKIE_NAME, baseOptions);
};



