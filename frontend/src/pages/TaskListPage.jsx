// src/pages/TaskListPage.js
import React, { useState, useEffect, useCallback } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import Task from '../components/Task';
import Pagination from '../components/Pagination';
import toast from 'react-hot-toast';

const TaskListPage = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const navigate = useNavigate();
  
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  const fetchTasks = useCallback(async (currentPage) => {
    if (!userInfo) {
      navigate('/login');
      return;
    }
    try {
      const config = {
        headers: { Authorization: `Bearer ${userInfo.token}` },
        params: { page: currentPage, limit: 5 }
      };
      const { data } = await axios.get('http://localhost:8000/api/tasks', config);
      setTasks(data.tasks);
      setPage(data.page);
      setPages(data.pages);
    } catch (error) {
      console.error('Failed to fetch tasks', error);
      if (error.response && error.response.status === 401) {
        localStorage.removeItem('userInfo');
        navigate('/login');
      }
    }
  }, [navigate, userInfo]);

  useEffect(() => {
    fetchTasks(page);
  }, [fetchTasks, page]);

  const createTaskHandler = async (e) => {
    e.preventDefault();
    const config = { headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${userInfo.token}` } };
    try {
      await axios.post('http://localhost:8000/api/tasks', { title, description, dueDate, priority }, config);
      setTitle('');
      setDescription('');
      setDueDate('');
      setPriority('Medium');
      fetchTasks(1); // Refresh list to the first page
      toast.success('Task Created')
    } catch (error) {
      toast.error('Failed to create task');
    }
  };

  return (
    <>
      <div className="form-container">
        <h2>Create a New Task</h2>
        <form onSubmit={createTaskHandler}>
          <div className="form-group">
            <label>Title</label>
            <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Description</label>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Due Date</label>
            <input type="date" value={dueDate} onChange={(e) => setDueDate(e.target.value)} required />
          </div>
          <div className="form-group">
            <label>Priority</label>
            <select value={priority} onChange={(e) => setPriority(e.target.value)}>
              <option value="Low">Low</option>
              <option value="Medium">Medium</option>
              <option value="High">High</option>
            </select>
          </div>
          <button type="submit" className="btn">Add Task</button>
        </form>
      </div>

      <h2>Your Tasks</h2>
      <div className="task-list">
       {tasks && tasks.length > 0 ? (
    tasks.map((task) => (
      <Task key={task._id} task={task} onUpdate={fetchTasks} />
    ))
  ) : (
    <p>No tasks found.</p>
  )}
      </div>
      
      <Pagination page={page} pages={pages} onPageChange={setPage} />
    </>
  );
};

export default TaskListPage;
 