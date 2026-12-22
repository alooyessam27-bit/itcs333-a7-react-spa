import React from "react";

export default function ItemDetails({ item }) {
    if (!item) {
        return null;
    }

    return (
        <div>
            <h2>Item Details</h2>

            <p>ID: {item.id}</p>
            <p>Name: {item.name}</p>
            <p>Price: {item.price}</p>
        </div>
    );
}