import React from "react";

const scaleNames = {
    c: '섭씨',
    f: '화씨'
}

function TemperatureInput(props) {
    const handleChange = (event) => {
        props.onTemperatureChange(event.target.value);
    }

    return (
        <fieldset className={`temp-fieldset scale-${props.scale}`}>
            <legend className="temp-legend">
                온도를 입력해 주세요 (단위: {scaleNames[props.scale]})
            </legend>
            <input
                className="temp-input"
                type="number"
                value={props.temperature}
                onChange={handleChange}
                placeholder="온도 입력"
            />
        </fieldset>
    );
}

export default TemperatureInput;