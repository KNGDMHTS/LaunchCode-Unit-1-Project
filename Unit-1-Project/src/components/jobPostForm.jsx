import { useState } from "react"
import DrawJob from "./jobData"
function AddJobForm(jobs,addJob) {

    const [jobName, setJobName] = useState("");
    const [employer, setEmployerName] = useState("");
    const [requirements, setRequirements] = useState("");

    let previewJob = {//In theory: pull the above state vars.
        jobName: jobName,
        employer: employer,
        requirements: requirements
    }

    return (
        <>
            <form>
                <label>
                Job Name:
                    <input type="text" value={jobName} onChange={(e) => setJobName(e.target.value)} />
                </label>
                <br/>
                <label>
                Company Name:
                    <input type="text" value={employer} onChange={(e) => setEmployerName(e.target.value)} />
                </label>
                <br/>
                <label>
                Requirements:
                    <input type="text" value={requirements} onChange={(e) => setRequirements(e.target.value)} />
                    
                </label>

                {DrawJob(previewJob)}

                <button text="Reset"> </button>

                <button text="Submit" onClick={addJob(jobName, employer, requirements)}/>
                

            </form>
        </>
    )

}


export default AddJobForm;