import React, { useState } from "react";
import "./FruitSelect.css"; // CSS 파일 불러오기

function FruitSelect() {
    const [value, setValue] = useState("apple"); // 초기값을 "apple"로 설정하여 기본 선택지가 보이게 함

    const handleChange = (event) => {
        setValue(event.target.value);
    };

    const handleSubmit = (event) => {
        alert("선택한 과일: " + value);
        event.preventDefault();
    };

    return (
        <div className="fruit-wrapper">
            <form className="fruit-form-container" onSubmit={handleSubmit}>
                <div>
                    <label className="form-label">
                        과일을 선택하세요
                    </label>
                    <div className="select-wrapper">
                        <select
                            value={value}
                            onChange={handleChange}
                            className="custom-select"
                        >
                            <option value={"apple"}>사과</option>
                            <option value={"banana"}>바나나</option>
                            <option value={"grapes"}>포도</option>
                            <option value={"melon"}>참외</option>
                        </select>
                    </div>
                </div>

                <button type="submit" className="submit-button">
                    제출하기
                </button>
            </form>
        </div>
    );
}

export default FruitSelect;