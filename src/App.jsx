import { useState } from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Home from './Pages/Home';
import Taskmanagement from './Pages/Taskmanagement';
import Tasks from './Pages/Tasks';

function App() {
  const [uname, setUname] = useState("");
  const [email, setEmail] = useState("");
  const [list, setList] = useState([]);

  return (
    <BrowserRouter>
      <Routes>
        <Route 
          path="/home" 
          element={<Home uname={uname} setUname={setUname} email={email} setEmail={setEmail} />} 
        />
        <Route 
          path="/taskmanagement" 
          element={<Taskmanagement uname={uname} email={email} list={list} setList={setList} />} 
        />
        <Route path='*' element={<Home/>}></Route>
        <Route path='/tasks' element={<Tasks tasks={list} />}/>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
