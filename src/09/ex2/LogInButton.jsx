import React from "react";

function LogInButton(props) {
    return(
        <button className="auth-button login-button" onClick={props.onClick}>
            <span>로그인</span>
            <svg className="button-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
            </svg>
        </button>
    );
}

export default LogInButton;