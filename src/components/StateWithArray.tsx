import {useState} from "react";

interface Item {
    id: string;
    text: string;
    done: boolean;
}

const StateWithArray = () => {

    const [items, setItems] = useState<Item[]>([]);
    const [text, setText] = useState("");

    const addItem = () => {
        if (text.trim() === "") return;

        const newItem: Item = {
            id: crypto.randomUUID(),
            text: text.trim(),
            done: false
        }

        setItems(prev => [ ...prev, newItem ]);
        setText("");
    }

    const deleteItem = (item_id: string) => {
        setItems(prev => prev.filter((e) => e.id !== item_id));
    }

    return (
        <>
            <div className="flex gap-2">
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    className="border px-4 py-2 flex-1"
                    placeholder="New Item"
                />
                <button
                    className="cursor-pointer bg-cf-dark-gray text-white py-2 px-4"
                    onClick={addItem}
                >
                    Add
                </button>
            </div>

            <ul className="pt-4 space-y-2">

                {items.map((item) => (
                    <li className="flex items-center justify-between gap-2">
                        <button className="cursor-pointer line-through text-cf-gray">
                            {item.text}
                        </button>
                        <button
                            className={"cursor-pointer bg-cf-dark-red text-white py-1 px-3"}
                            onClick={() => deleteItem(item.id)}
                        >
                            Delete
                        </button>
                    </li>
                ))}

            </ul>

            <p className={"text-center text-cf-dark-gray pt-4"}>
                {items.length === 0
                ? "No Items Found"
                : `${items.length} items`
                }
            </p>

        </>
    )
}

export default StateWithArray;