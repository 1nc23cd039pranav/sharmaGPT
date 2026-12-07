import "./sidebar.css";

function Sidebar() {
    return (
        <section className="sidebar">
            {/* new chat button */}
            <button>
                <img src="src/assets/Logo.png" alt="logo" className="logo" />
                <span><i className="fa-solid fa-pen-to-square"></i></span>
            </button>

            {/* chat history */}
            <ul className="history">
                <li>Chat 1</li>
                <li>Chat 2</li>
                <li>Chat 3</li>
            </ul>

            <div className="sign">
                <p>By Pranav Sharma &hearts;</p>
            </div>
        </section>
    )
}

export default Sidebar;

