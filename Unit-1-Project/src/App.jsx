import './App.css';
import { useState } from 'react';
import { Routes, Route } from 'react-router';
import DisplayJobs from './components/jobData';
import AddJobForm from './components/jobPostForm';
import DisplayHeader from './components/header'

function App() {
    const [job, addJob] = useState([
        {
            id: 0,
            jobName: "Delivery Driver",
            employer: "Strife Delivery Service",
            requirements: ["Able to lift heavy loads", "Provide own transportation for use in deliveries"],
            applicants: ["Yuffie Kisaragi"]
        },
        {
            id: 1,
            jobName: "Magitek Engineer",
            employer: "Garlond Ironworks",
            requirements: ["Basic understanding of atheric principles"],
            applicants: []
        },
        {
            id: 2,
            jobName: "Apprentice Weaver",
            employer: "Sunsilk Tapestries",
            requirements: [],
            applicants: []
        },
        {
            id: 3,
            jobName: "Apprentice Botanist",
            employer: "Botanist's Guild of Gridania",
            requirements: ["Willingness to be a caretaker of nature"],
            applicants: []
        },
        {
            id: 4,
            jobName: "Tomestone Accountant",
            employer: "Rowena's House of Splendors",
            requirements: ["Basic literacy and aritmetic skills"],
            applicants: []
        }
    ]);

    return <>
        <DisplayHeader />
            <Routes>
                <Route path="/" element={<DisplayJobs Job={job} />} />
                <Route path="/post_A_Job" element={<AddJobForm  />} />
            </Routes>
    </>
}
//Been passing the prop to the wrong item... Doesn't go to "Route", it goes to the element "DisplayJobs"
export default App
