import { useState } from "react";

const Button = () => {
    const [count, setCount] = useState(0);
    const updateCount = () => {
        setCount(count + 1);
    }

    return (
        <div className="button-wrapper">
            <button onClick={updateCount}>Count: {count}</button>
        </div>
    )
};

export default Button;