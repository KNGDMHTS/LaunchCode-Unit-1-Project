let jobTemplate = {//Is this gonna get explicitly called anywhere? Don't know, but it helps ME.
    id: null,
    jobName: null,
    employer: null,
    requirements: [null, null, null, null, null],
    applicants: []
}

let jobs = [];

let nextJobID = 0;

function getNextJobID() {//Job IDs should be unique, so get a new one whenever a job gets created.
    return nextJobID++;
}

function createSampleData() {//Call when loading the page for the first time, and only once
    let firstJob = jobTemplate;
    firstJob.id = getNextJobID();
    firstJob.employer = "Strife Delivery Service"
    firstJob.jobName = "Delivery Driver"
    firstJob.requirements = ["Able to lift heavy loads", "Provide own transportation for use in deliveries"];
    firstJob.applicants = ["Yuffie Kisaragi"];

    //let secondJob = jobTemplate;

    jobs.append(firstJob);
}

export default { jobs };