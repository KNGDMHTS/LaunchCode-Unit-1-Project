let jobTemplate = {//Is this gonna get explicitly called anywhere? Don't know, but it helps ME.
    id: null,
    jobName: null,
    employer: null,
    requirements: [null, null, null, null, null],
    applicants: []
}

let jobs = [
    {
        id:0, 
        jobName:"Delivery Driver", 
        employer:"Strife Delivery Service",
        requirements:["Able to lift heavy loads", "Provide own transportation for use in deliveries"],
        applicants: ["Yuffie Kisaragi"]
    }
];

/** 
let nextJobID = 1;

function getNextJobID() {//Job IDs should be unique, so get a new one whenever a job gets created.
    return nextJobID++;
}
*/

function DisplayJobs() {

    return (
    <>
        <ul>
                {jobs.map((job) => <li key={job.ID}> {job.jobName} wanted by {job.employer}</li>)}
        </ul>
    </>
    )
}

export default DisplayJobs ;