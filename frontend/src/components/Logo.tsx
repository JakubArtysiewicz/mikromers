import {Link} from "react-router-dom";

export default function Logo(){
    return(
        <Link to="/test">
            <h1 className="text-xl font-bold">
                My App
            </h1>
        </Link>
    );
}