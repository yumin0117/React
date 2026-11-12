import React from "react";

function BoilingVerdict(props) {
    // 100도 이상이면 true, 아니면 false (NaN 방지 포함)
    const isBoiling = !isNaN(props.celsius) && props.celsius >= 100;

    return (
        <div className={`kettle-result-box ${isBoiling ? "is-boiling" : "is-calm"}`}>
            {/* 주전자 그래픽 영역 */}
            <div className="kettle-drawing">
                {/* 끓을 때 올라오는 수증기 */}
                <div className="steam-group">
                    <span className="vapor v1"></span>
                    <span className="vapor v2"></span>
                    <span className="vapor v3"></span>
                </div>

                {/* 주전자 본체 및 부속 */}
                <div className="kettle-part-lid"></div>
                <div className="kettle-part-handle"></div>
                <div className="kettle-part-spout"></div>
                <div className="kettle-part-body">
                    {/* 내부 물과 기포 */}
                    <div className="kettle-water">
                        <span className="water-bubble wb1"></span>
                        <span className="water-bubble wb2"></span>
                        <span className="water-bubble wb3"></span>
                        <span className="water-bubble wb4"></span>
                        <span className="water-bubble wb5"></span>
                    </div>
                </div>
            </div>

            {/* 상태 안내 문구 */}
            <p className="kettle-message">
                {isBoiling ? "🔥 보글보글! 물이 끓고 있습니다." : "💧 물이 잔잔합니다. (끓지 않음)"}
            </p>
        </div>
    );
}

export default BoilingVerdict;