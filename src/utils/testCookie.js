export const setTestCookie = async () => {
    const response = await fetch('https://192.168.1.195:8000/api/test-cookie/', {
        credentials: 'include'
    });
    const data = await response.json();
    console.log("Set Cookie Response:", data);
};

export const checkTestCookie = async () => {
    const response = await fetch('https://192.168.1.195:8000/api/check-cookie/', {
        credentials: 'include'
    });
    const data = await response.json();
    console.log("Check Cookie Response:", data);
};