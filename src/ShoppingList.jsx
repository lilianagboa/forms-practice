import React, { useState } from 'react';
import { v4 as uuidv4 } from 'uuid';
import NewItemForm from './NewItemForm.jsx';
import Item from './Item.jsx';

const ShoppingList = () => {
    const INITIALSTATE = [
        { id: uuidv4(), name: 'Butter', qty: 3 }, 
        { id: uuidv4(), name: 'Milk', qty: 1 }
    ]

    const [items, setItems] = useState(INITIALSTATE);
    const addItem = (newItem) => {
        setItems(items => [...items, { ...newItem, id: uuidv4() }]);
    }

    return( 
        <div> 
            <h3> Shopping List: </h3>
            <NewItemForm addItem={addItem} />
            <div> 
                {items.map(({ id, name, qty }) => <Item id={id} name={name} qty={qty} key={id} /> )}
            </div>
        </div>
    )
} 

export default ShoppingList;