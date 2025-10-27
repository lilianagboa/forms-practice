import { useState } from 'react'; 
import UserForm from './UserForm'; 
import ShoppingList from './ShoppingList';
import SimpleForm from './SimpleForm';

import './App.css'

function App() {
  return (
    <div className="App" > 
      <h1>User List</h1>
      <ShoppingList />
      <UserForm />
      <SimpleForm />

    </div>
  )
}

export default App
