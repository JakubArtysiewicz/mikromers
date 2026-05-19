import { useEffect, useState } from "react";

export default function Main() {
    const [main, setMain] = useState("");

    useEffect(() => {
        fetch("/api/main")
            .then(res => res.text())
            .then(data => setMain(data));
    }, []);

    return (
        <div>
            <h1>Frontend React</h1>
            <p>Backend says: {main}</p>
        </div>
    );
}
