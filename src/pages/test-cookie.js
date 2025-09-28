import { useEffect } from "react";
import { setTestCookie, checkTestCookie } from "@/utils/testCookie";

const TestCookiePage = () => {
    useEffect(() => {
        setTestCookie().then(() => checkTestCookie());
    }, []);

    return (
        <div>
            <h1>Test Cookies</h1>
            <button onClick={setTestCookie}>Set Test Cookie</button>
            <button onClick={checkTestCookie}>Check Test Cookie</button>
        </div>
    );
};

export default TestCookiePage;