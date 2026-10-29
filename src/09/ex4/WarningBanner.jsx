import React from "react";

function WarningBanner(props) {
    if (!props.warning){
        return null;
    }

    return(
        <div className="warning-banner" role="alert">
            <div className="warning-icon">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M12 3L2 20h20L12 3z" />
                    <path d="M12 10v4M12 17h.01" />
                </svg>
            </div>
            <div className="warning-text">
                <strong className="warning-title">경고!</strong>
                <p className="warning-desc">이 작업은 주의가 필요합니다. 내용을 다시 한번 확인해 주세요.</p>
            </div>
        </div>
    );
}

export default WarningBanner;