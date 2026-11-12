import React from "react";
import TemperatureInput from "./TemperatureInput";
import "./Calculator.css";

function Calculator() {
    return (
        <div className="calc-wrapper">
            <div className="calc-container">
                <h2 className="calc-title">🌡️ 온도 변환기</h2>
                <div className="calc-inputs">
                    <TemperatureInput scale={"c"} />
                    <TemperatureInput scale={"f"} />
                </div>
            </div>
        </div>
    );
}

export default Calculator;