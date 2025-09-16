import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = ({ uname, setUname, email, setEmail }) => {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(uname, email);
    navigate('/taskmanagement');   // no need to pass state
  };

  return (
    <>
      <h1 className='font-bold text-gray-200'>Task Management App</h1>
      <form onSubmit={handleSubmit}>
        <label className='text-xl text-gray-200 mr-1.5'>Name:</label>
        <input
          type="text"
          placeholder="Name"
          className="border border-gray-600 p-1 rounded mt-4"
          value={uname}
          onChange={(e) => setUname(e.target.value)}
          required
        /><br />

        <label className='text-xl text-gray-200 mr-1.5'>Email:</label>
        <input
          type="email"
          placeholder="abc@mail.com"
          className="border border-gray-600 p-1 rounded mt-4"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        /><br />

        <button type="submit" className="mt-2 border px-2 py-1 rounded bg-blue-500 text-white">
          Submit
        </button>
      </form>
    </>
  );
};

export default Home;
