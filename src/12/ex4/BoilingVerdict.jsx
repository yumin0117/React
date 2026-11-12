import React from "react";

function BoilingVerdict(props) {
    if (props.celsius >= 100) {
        return (
            <div className="verdict-box boiling">
                <p>🔥 물이 끓습니다.</p>
            </div>
        );
    }
    return (
        <div className="verdict-box calm">
            <p>💧 물이 끓지 않습니다.</p>
        </div>
    );
}

export default BoilingVerdict;