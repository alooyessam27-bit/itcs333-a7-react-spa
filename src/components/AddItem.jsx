import React, { useState } from "react" ;

export default function AddItem({ onAdd }) {
    const [name, setName] = useState("");
    const [error, setError] = useState("");

    async function handleSubmit(e) {
        e.preventDefault();
        setError("");

        if (name.trim() === "") {
            setError("Name is required");
            return;
        }

        try {
            const response = await fetch("/api/items", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    name: name.trim()
                })
            });

            if (!response.ok) {
                throw new Error("Failed to add item");
            }

           const result = await response.json();

onAdd(result.data || result);
setName("");

        } catch (error) {
            setError("Failed to add item");
        }
    }

    return (
        <form onSubmit={handleSubmit}>
            <label htmlFor="name">Name</label>

            <input
                id="name"
                name="name"
                value={name}
                onChange={e => setName(e.target.value)}
            />

            <button type="submit">Add Item</button>

            {error && <p role="alert">{error}</p>}
        </form>
    );
}