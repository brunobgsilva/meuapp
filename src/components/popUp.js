import React from 'react';
import './popUp.css'

function popUp({showPopUp, closePopUp}) {
    if (!showPopUp) {
        return null;
    };

    return (
        <div className="popUpLogin">
            <label className="loginLabel">Login</label>
            <input  className="loginInput" placeholder="usuario"></input>
            
            <label className="loginLabel">Senha</label>
            <input className="loginInput" placeholder="senha"></input>

            <div>
                <button className="loginButton">Login</button>
                <button className="cancelButton" onClick={ closePopUp }>Cancelar</button>
            </div>
            
        </div>
    );
};

export default popUp;