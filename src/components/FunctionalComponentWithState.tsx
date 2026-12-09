import {useState} from "react";

const FunctionalComponentWithState = () => {

    const [count, setCount] = useState(0);

    // const [user, setUser] = useState<User | null>(null);
    
    const increaseCount = () => {
        setCount(count + 1);
    }


    return (
        <>
            <h1 className="text-center">Count: {count}</h1>
            <div className="text-center">
                <button className="bg-black text-white py-2 px-4" onClick={increaseCount}>
                    Increase
                </button>
            </div>
        </>
    )
}

export default FunctionalComponentWithState