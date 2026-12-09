import './App.css';
import React from 'react';
import { Routes, Route } from 'react-router';
import DisplayJobs from './components/jobData';
import AddJobForm from './components/jobPostForm';
import DisplayHeader from './components/header'

function App() {

  return (
      <>
        <DisplayHeader />
            <Routes>
              <Route path="/" element={<DisplayJobs />} />
              <Route path="/post_A_Job" element={<AddJobForm />} />
            </Routes>
    </>
  )
}

export default App
