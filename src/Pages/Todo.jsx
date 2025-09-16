import React, { useState } from 'react';

const Todo = ({ activity }) => {
  const [checked, setChecked] = useState(false);

  const handleChange = () => {
    setChecked(!checked);
  };

  return (
    <div className="flex items-center">
      <input type="checkbox" onChange={handleChange} className="mr-2" />
      <span style={{ textDecoration: checked ? "line-through" : "none" }}>
        {activity}
      </span>
    </div>
  );
};

export default Todo;
