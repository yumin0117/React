import React from "react";
import "./Mailbox.css";

function Mailbox(props) {
    const unreadMessages = 3;

    return(
        <div className="mailbox-page">
            <div className="mailbox-card">
                <div className="mailbox-icon-wrap">
                    <div className="mailbox-icon">
                        <svg viewBox="0 0 24 24" aria-hidden="true">
                            <rect x="3" y="5" width="18" height="14" rx="2" />
                            <path d="M3 7l9 6 9-6" />
                        </svg>
                    </div>
                    {unreadMessages > 0 &&
                        <span className="unread-badge">{unreadMessages}</span>
                    }
                </div>

                <h1 className="mailbox-title">안녕하세요!</h1>

                {unreadMessages > 0 &&
                    <h2 className="mailbox-message">
                        현재 <strong>{unreadMessages}개</strong>의 읽지 않은 메세지가 있습니다.
                    </h2>
                }

                <button className="mailbox-button">
                    <span>메일함 열기</span>
                    <svg className="button-icon" viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                </button>
            </div>
        </div>
    );
}

export default Mailbox;