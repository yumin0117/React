import React from "react";

function Toolbar(props) {
    const {isLoggedIn, loginClick, logoutClick} = props;

    return (
        <header className="toolbar">
            <div className="toolbar-inner">
                <div className="toolbar-logo">
                    <span className="logo-mark">R</span>
                    <span className="logo-text">React Lab</span>
                </div>

                <nav className="toolbar-menu">
                    <a href="#">홈</a>
                    <a href="#">실습</a>
                    <a href="#">자료실</a>
                </nav>

                <div className="toolbar-actions">
                    {
                        isLoggedIn && <span className="welcome-text">환영합니다.</span>
                    }
                    {
                        isLoggedIn
                            ? <button className="toolbar-button logout" onClick={logoutClick}>로그아웃</button>
                            : <button className="toolbar-button login" onClick={loginClick}>로그인</button>
                    }
                </div>
            </div>
        </header>
    );
}

export default Toolbar;