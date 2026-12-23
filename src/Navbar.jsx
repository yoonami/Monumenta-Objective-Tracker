import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";

export default function Navbar({theme, toggleTheme}) {

    return (
        <div id="navbar">
            <div></div>
            <h3>Monumenta Objective Tracker</h3>
            <div>
                <FontAwesomeIcon 
                    id="theme-icon"
                    icon={theme === "light" ? faSun : faMoon}
                    onClick={toggleTheme}
                />
            </div>
        </div>
    );
}