import React, {useState} from "react";
import WarningBanner from "./WarningBanner";
import "./MainPage.css";

function MainPage() {
    const [showWarning, setShowWarning] = useState(false);

    const btnListener = () => {
        setShowWarning(prevShowWarning => !prevShowWarning);
    }

    return(
        <div className="main-page">
            <div className="main-card">
                <h1 className="main-title">경고 배너 예제</h1>
                <p className="main-desc">버튼을 눌러 경고 메시지를 보이거나 감출 수 있습니다.</p>

                <WarningBanner warning={showWarning}/>

                <button
                    className={`toggle-button ${showWarning ? "toggle-button--hide" : ""}`}
                    onClick={btnListener}
                >
                    <svg className="button-icon" viewBox="0 0 24 24" aria-hidden="true">
                        {showWarning
                            ? <path d="M3 3l18 18M10.6 10.6a2 2 0 0 0 2.8 2.8M9.9 5.1A9.8 9.8 0 0 1 12 5c5 0 9 4.5 10 7a12.6 12.6 0 0 1-3.2 4.3M6.1 6.1C3.9 7.6 2.5 9.8 2 12c1 2.5 5 7 10 7a9.6 9.6 0 0 0 4.9-1.3" />
                            : <><path d="M2 12c1-2.5 5-7 10-7s9 4.5 10 7c-1 2.5-5 7-10 7S3 14.5 2 12z" /><circle cx="12" cy="12" r="3" /></>
                        }
                    </svg>
                    <span>{showWarning ? "감추기" : "보이기"}</span>
                </button>
            </div>
        </div>
    )
}

export default MainPage;