import {useState } from "react"
function AddJobForm() {

    const [jobName, setJobName] = useState("");
    const [employer, setEmployerName] = useState("");
    const [requirements, setRequirements] = useState("");


    return (
        <>
            <form>
                <label>
                Job Name:
                    <input type="text" value={jobName} onChange{(e)=> setJobName(e.target.value)}/>
                </label>

            </form>

            //Data preview

        </>
    )

}


export default AddJobForm;