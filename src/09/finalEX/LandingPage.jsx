import React, {useState} from "react";
import Toolbar from "./Toolbar";
import wonyong from "./wonyong.png";
import "./LandingPage.css";

function LandingPage() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);

    const loginClick = () => {
        setIsLoggedIn(true);
    }

    const logoutClick = () => {
        setIsLoggedIn(false);
    }

    return(
        <div className="landing-page">
            <Toolbar isLoggedIn={isLoggedIn} loginClick={loginClick} logoutClick={logoutClick}/>

            <main className="hero">
                <div className="hero-text">
                    <span className="hero-badge">Chapter 09</span>
                    <h1 className="hero-title">
                        조건부 렌더링<br />
                        <span className="highlight">실습 화면</span>입니다.
                    </h1>
                    <p className="hero-desc">
                        로그인 상태에 따라 상단 툴바의 문구와 버튼이 바뀌는 것을 확인해 보세요.
                    </p>
                    <div className={`hero-status ${isLoggedIn ? "hero-status--on" : ""}`}>
                        <span className="status-dot"></span>
                        {isLoggedIn ? "현재 로그인 상태입니다" : "현재 로그아웃 상태입니다"}
                    </div>
                </div>

                <div className="hero-image-wrap">
                    <img className="hero-image" src={wonyong} alt="실습 이미지"/>
                </div>
            </main>
        </div>
    )
}

export default LandingPage;