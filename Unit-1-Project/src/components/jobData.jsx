import "./jobData.css"

let jobTemplate = {//Is this gonna get explicitly called anywhere? Don't know, but it helps ME.
    id:null,
    jobName:null,
    employer:null,
    requirements:[],
    applicants: []
}

let jobs = [
    {
        id:0, 
        jobName:"Delivery Driver", 
        employer:"Strife Delivery Service",
        requirements:["Able to lift heavy loads", "Provide own transportation for use in deliveries"],
        applicants: ["Yuffie Kisaragi"]
    },
    {
        id:1,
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
        id:3,
        jobName: "Apprentice Botanist",
        employer: "Botanist's Guild of Gridania",
        requirements: ["Willingness to be a caretaker of nature"],
        applicants: []
    },
    {
        id:4,
        jobName: "Tomestone Accountant",
        employer: "Rowena's House of Splendors",
        requirements: ["Basic literacy and aritmetic skills"],
        applicants: []
    }
];

function DisplayJobs() {

    return (
    <>
        <div className="jobGrid">
                {jobs.map((job) =>
                <div key={job.id}> 
                    <div>{job.jobName}</div>
                    <div>{job.employer}</div>
                    {job.requirements.map((req) => <p key={job.requirements.keys()}> {req}</p>)}
                </div>)}
        </div>
    </>
    )
}

export default DisplayJobs ;