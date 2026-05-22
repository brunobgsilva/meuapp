import './home.css'
import PopUp from './popUp';
import Post from './post';
import { Link } from 'react-router-dom';
import { useState } from 'react';

function HomePage() {

    const [showPopUp, setShowPopUp] = useState(false);
    const [likes, dislikes] = useState(0);

    return(

        <div className="grid-container">
            
            <header className="header">
                <button className="logButton" onClick={ () => setShowPopUp(true) }>
                    Login
                </button>
            </header>

            <aside className="sidebar">
                <Link to='/example'>
                    <button type='button'>Ir para example</button>
                </Link>            
            </aside>

            <main className="content">
                <PopUp showPopUp={showPopUp} closePopUp={ () => setShowPopUp(false) }></PopUp>

                <textarea placeholder='Digite aqui'></textarea>

                <Post likes={1} dislikes={3} textContent={}></Post>
            </main>

        </div>

    )
};

export default HomePage;