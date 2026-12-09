import { Link } from "react-router";

function DisplayHeader() {

    return (
        <>
            <header>
                <div><Link to="/"> Home </Link></div>
                <div><Link to="/post_A_Job"> Post a job </Link></div>
            </header>
        </>
    )

}

export default DisplayHeader