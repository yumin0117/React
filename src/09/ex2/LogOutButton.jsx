import React from "react";

function LogOutButton(props) {
    return(
        <button className="auth-button logout-button" onClick={props.onClick}>
            <svg className="button-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l-5-5 5-5M5 12h11" />
            </svg>
            <span>로그아웃</span>
        </button>
    );
}

export default LogOutButton;