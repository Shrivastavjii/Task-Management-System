// src/components/Task.js
import React, { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const Task = ({ task, onUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({ ...task });
  const userInfo = JSON.parse(localStorage.getItem('userInfo'));

  const deleteHandler = async (id) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      try {
        const config = { headers: { Authorization: `Bearer ${userInfo.token}` } };
        await axios.delete(`http://localhost:8000/api/tasks/${id}`, config);
        onUpdate(1); // Refresh list
        toast.success('Task Deleted')
      } catch (error) {
        toast.error('Could not delete task');
      }
    }
  };
  
  const updateHandler = async (e) => {
    e.preventDefault();
    try {
      const config = { headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${userInfo.token}` } };
      await axios.put(`http://localhost:8000/api/tasks/${task._id}`, editData, config);
      setIsEditing(false);
      onUpdate(1); // Refresh list
      toast.success('Updated Successfully')
    } catch (error) {
      toast.error('Could not update task');
    }
  };

  const toggleStatusHandler = async () => {
    const newStatus = task.status === 'pending' ? 'completed' : 'pending';
    try {
        const config = { headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${userInfo.token}` } };
        await axios.put(`http://localhost:8000/api/tasks/${task._id}`, { status: newStatus }, config);
        onUpdate(1); // Refresh list
    } catch (error) {
        toast.error('Could not update status');
    }
  };
  
  const handleInputChange = (e) => {
      const { name, value } = e.target;
      setEditData(prev => ({...prev, [name]: value}));
  };

  return (
    <div className={`task-card task-card-${task.priority}`}>
      {isEditing ? (
        <form onSubmit={updateHandler}>
          <div style={{ padding : '6px', margin:"3px"}}>
          <span>Title : </span> <div style={{margin: '3px'}}><input type="text" name="title" value={editData.title} onChange={handleInputChange} /></div>
          <span>Description :</span><div><textarea name="description" value={editData.description} onChange={handleInputChange}></textarea></div>
          <span>Due Date : </span><div><input type="date" name="dueDate" value={new Date(editData.dueDate).toISOString().split('T')[0]} onChange={handleInputChange} /></div>
          <div> Priority</div><select name="priority" value={editData.priority} onChange={handleInputChange}>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
          </div>
          <div style={{margin: '4px'}}><button type="submit" className="btn">Save</button></div>
          <button type="button" onClick={() => setIsEditing(false)} className="btn btn-delete">Cancel</button>
        </form>
      ) : (
        <>
          <div className="task-header">
            <h3 className="task-title">{task.title}</h3>
            <span className={`task-status task-status-${task.status}`}>{task.status}</span>
          </div>
          <div className="task-body">
            <p>{task.description}</p>
            <p><strong>Due:</strong> {new Date(task.dueDate).toLocaleDateString()}</p>
          </div>
          <div className="task-footer">
            <button onClick={toggleStatusHandler} className="btn btn-complete">
              {task.status === 'pending' ? 'Mark as Completed' : 'Mark as Pending'}
            </button>
            <button onClick={() => setIsEditing(true)} className="btn btn-edit">Edit</button>
            <button onClick={() => deleteHandler(task._id)} className="btn btn-delete">Delete</button>
          </div>
        </>
      )}
    </div>
  );
};

export default Task;