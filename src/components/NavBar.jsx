import { Link } from "react-router-dom";
import "../css/Navbar.css";
{/* <NavBar /> */}

function NavBar(){
    return <nav className="navbar">     
    <div className="navbar-brand">
        <Link to="/">Movie App</Link>
        </div> 
        <div className="navbar-links"> 
            <Link to="/Home" className="nav-link">Home</Link>
            <Link to="/Favorites" className="nav-link">Favorites</Link>
        </div>        
        </nav>              
}

export default NavBar;