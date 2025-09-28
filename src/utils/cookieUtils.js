import Cookies from "js-cookie";

/**
 *  Retrieve Cookie Value (Handles Edge Cases + Uses js-cookie)
 */
export const getCookie = (name) => {
    if (typeof document === "undefined") {
        console.warn(" [COOKIES] getCookie() called in a non-browser environment.");
        return null;
    }

    try {
        const token = Cookies.get(name); //  Use js-cookie for safer retrieval
        console.log(` [COOKIES] getCookie('${name}') →`, token ? ` Found: ${token}` : " Not Found");
        return token;
    } catch (error) {
        console.error(` [COOKIES] Failed to read '${name}':`, error);
        return null;
    }
};

/**
 *  Store Token in Cookies (Handles CORS + Secure Storage)
 */
export const setCookie = (name, value, days = 1) => {
    if (typeof document === "undefined") return;

    try {
        const secureFlag = window.location.protocol === "https:" ? { secure: true, sameSite: "None" } : {};
        
        Cookies.set(name, value, {
            expires: days,
            path: "/",
            ...secureFlag,
        });

        console.log(` [COOKIES] Set '${name}' successfully.`);
    } catch (error) {
        console.error(` [COOKIES] Failed to set '${name}':`, error);
    }
};

/**
 *  Delete Token on Logout (Ensures Cookie Removal)
 */
export const deleteCookie = (name) => {
    if (typeof document === "undefined") return;

    try {
        Cookies.remove(name, { path: "/" });
        console.log(` [COOKIES] Deleted '${name}' successfully.`);
    } catch (error) {
        console.error(` [COOKIES] Failed to delete '${name}':`, error);
    }
};

/**
 *  Utility to Retrieve Access Token (For API Requests)
 */
export const getAccessToken = () => getCookie("access_token");