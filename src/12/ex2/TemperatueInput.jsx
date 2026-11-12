import React, { useState } from "react";
import BoilingVerdict from "./BoilingVerdict";
import "./KettleApp.css"; // 🔥 CSS 임포트 추가

function TemperatueInput() {
    const [temperature, setTemperature] = useState('');

    const handleChange = (event) => {
        setTemperature(event.target.value);
    };

    return (
        <div className="kettle-app-container">
            <fieldset className="kettle-app-card">
                <legend className="kettle-app-title">섭씨 온도를 입력하세요</legend>
                <div className="kettle-input-group">
                    <input
                        type="number"
                        className="kettle-input"
                        value={temperature}
                        onChange={handleChange}
                        placeholder="예: 100"
                    />
                    <span className="kettle-unit">°C</span>
                </div>
                <BoilingVerdict celsius={parseFloat(temperature)} />
            </fieldset>
        </div>
    );
}

export default TemperatueInput;