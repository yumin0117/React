import React, {useState} from "react";
import LogOutButton from "./LogOutButton";
import Greeting from "../ex1/Greeting";
import LogInButton from "./LogInButton";
import "./LogInControl.css";

function LogInControl() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const logInClickListener = () => {
        setIsLoggedIn(true);
    }

    const logOutClickListener = () => {
        setIsLoggedIn(false);
    }

    let button;

    if (isLoggedIn){
        button = <LogOutButton onClick={logOutClickListener}/>
    }else {
        button = <LogInButton onClick={logInClickListener}/>
    }

    return(
        <div className="login-page">
            <div className="login-card">
                <div className="card-header">
                    <div className={`avatar ${isLoggedIn ? "avatar--active" : ""}`}>
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <circle cx="12" cy="8" r="4" />
                            <path d="M4 21c0-4.4 3.6-8 8-8s8 3.6 8 8" />
                        </svg>
                    </div>
                    <span className={`status-badge ${isLoggedIn ? "status-badge--online" : ""}`}>
                        <span className="status-dot"></span>
                        {isLoggedIn ? "로그인됨" : "게스트"}
                    </span>
                </div>

                <div className="greeting-area">
                    <Greeting isLoggedIn={isLoggedIn}/>
                    <p className="description">
                        {isLoggedIn
                            ? "모든 서비스를 자유롭게 이용하실 수 있습니다."
                            : "로그인하고 나만의 맞춤 서비스를 이용해 보세요."}
                    </p>
                </div>

                {button}

                <p className="card-footer">
                    {isLoggedIn ? "안전하게 로그인되어 있습니다" : "계정이 없으신가요? "}
                    {!isLoggedIn && <a href="#">회원가입</a>}
                </p>
            </div>
        </div>
    )
}

export default LogInControl;