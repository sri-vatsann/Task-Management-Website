import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Tasks = ({ tasks }) => {
  const [search, setSearch] = useState("");
  const [checkedList, setCheckedList] = useState([]);
  const Navigator=useNavigate();

  // Initialize checkedList whenever tasks change
 

  // Toggle checkbox
  const toggleChecked = (index) => {
    const updatedChecked = [...checkedList];
    updatedChecked[index] = !updatedChecked[index];
    setCheckedList(updatedChecked);
  };

  // Filter tasks based on search input
  const filteredTasks = tasks.filter(task =>
    task.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-4">
      <h1 className="text-2xl mb-4">All Tasks</h1>

      <input
        type="text"
        style={{width:"600px"}}
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 mb-4 w-full"
      />

      <ul>
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task, index) => (
            <li key={index} className="flex items-center border border-x-0 border-t-0 border-gray-500 p-2 mt-1">
              <input 
                type="checkbox" 
                checked={checkedList[index]} 
                onChange={() => toggleChecked(index)} 
                className="mr-2"
              />
              <span style={{ textDecoration: checkedList[index] ? "line-through" : "none" }}>
                {task}
              </span>
            </li>
          ))
        ) : (
          <li className="text-gray-500 mt-2">No tasks found</li>
        )}
      </ul>

      <button className='mt-4' onClick={()=>{Navigator("/taskmanagement")}}>⬅</button>
    </div>
  );
};

export default Tasks;
