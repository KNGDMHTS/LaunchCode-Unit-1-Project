import "./jobData.css"

let jobTemplate = {//Is this gonna get explicitly called anywhere? Don't know, but it helps ME.
    id:null,
    jobName:null,
    employer:null,
    requirements:[],
    applicants: []
}

function DrawJob(job) {
    return ( //Can't have an anchor tag, React wants that to ALSO have a unique key.
        <div key={job.id}>
            <div>{job.jobName}</div>
            <div>{job.employer}</div>
            {job.requirements.map((req) => <p key={req}> {req}</p>)}
        </div>
    )
};

function DisplayJobs({ Job }) {

    return (
    <>
        <div className="jobGrid">
                {Job.map((job) => DrawJob(job))}
        </div>
    </>
    )
}

export default DisplayJobs ;