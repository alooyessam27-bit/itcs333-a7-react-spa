import React, { useState, useEffect } from "react";
import ItemList from "./components/ItemList";
import ItemDetails from "./components/ItemDetails";
import AddItem from "./components/AddItem";

export default function App() {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedItem, setSelectedItem] = useState(null);

    async function getItems() {
        setLoading(true);
        setError("");

        try {
            const response = await fetch("/api/items");

            if (!response.ok) {
                throw new Error("Failed to load items");
            }

            const result = await response.json();
            setItems(result.data || result);

        } catch (error) {
            setError("Failed to load items");
        } finally {
            setLoading(false);
        }
    }
function addItem(item) {
    setItems(oldItems => [...oldItems, item]);
}
    useEffect(() => {
        getItems();
    }, []);

    return (
        <div>
            <h1>Items</h1>

<AddItem onAdd={addItem} />
            {loading && <p>Loading...</p>}

            {error && <p role="alert">{error}</p>}

            {!loading && !error && (
                <ItemList
                    items={items}
                    onSelect={setSelectedItem}
                />
            )}

            <ItemDetails item={selectedItem} />
        </div>
    );
}