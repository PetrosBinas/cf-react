const CounterWithoutState = () => {
    let count = 0;
    const increaseCount = () => {
        count++;
        console.log(count);
    }

    return (
        <h1 className="text-center">
            <div className="text-center">
                <button className="bg-black text-white py-2 px-4" onClick={increaseCount}>
                    Increase
                </button>
            </div>
        </h1>
    )
}

export default CounterWithoutState;