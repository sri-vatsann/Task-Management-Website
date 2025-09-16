import React, { useState } from 'react';
import Todo from './Todo';
import { useNavigate } from 'react-router-dom';

const Taskmanagement = ({ uname, email, list, setList }) => {
  
  const [item, setItem] = useState("");
  const [editIndex, setEditIndex] = useState(null); 

  const Navigator = useNavigate();
  const navtasks=()=>{
    Navigator("/tasks")
  }

  // Add or edit task
  const handleDataChange = (e) => {
    e.preventDefault();
    if(item.trim() === "") return;

    if(editIndex !== null){
      // Edit mode
      const updatedList = [...list];
      updatedList[editIndex] = item;
      setList(updatedList);
      setEditIndex(null); // reset edit mode
    } else {
      // Add 
      setList([...list, item]);
    }

    setItem(""); // clear input
  };

  // Delete task
  const deleteTask = (index) => {
    const updatedList = [...list];
    updatedList.splice(index, 1);
    setList(updatedList);

    // if deleting the task currently being edited, reset edit
    if(editIndex === index){
      setItem("");
      setEditIndex(null);
    }
  };

  // Edit task
  const editTask = (index) => {
    setItem(list[index]); // put task in input
    setEditIndex(index);  // set edit mode
  };

  return (
    <>
      <h1 className="text-2xl">Welcome {uname?.toUpperCase()}</h1>
      <h2 className="text-xl mt-3">Add your Tasks below!</h2>

      <form onSubmit={handleDataChange}>
        <input
          type="text"
          className="border border-gray-600 mr-1.5 p-2 mt-6"
          style={{ width: "600px" }}
          onChange={(e) => setItem(e.target.value)}
          value={item}
        />
        <button className="mr-1.5 px-3 py-1 bg-blue-500 text-white rounded" type="submit">
          {editIndex !== null ? "Edit" : "Add"}
        </button>
      </form>

      <ul className="mt-4">
        {list.map((task, index) => (
          <li key={index} className="border border-x-0 border-t-0 border-gray-500 p-2 mt-1 flex justify-between items-center">
            <Todo activity={task} />
            <div className='space-x-1'>
              <button className='' onClick={() => editTask(index)}>✏️</button>
              <button className='text-red-500' onClick={() => deleteTask(index)}>x</button>
            </div>
          </li>
        ))}
      </ul>    
     <button className="mr-2 mt-4" onClick={()=>{Navigator("/home")}}>Home</button>
      <button onClick={navtasks}>Go to Tasks</button>
    </>
  );
};

export default Taskmanagement;
