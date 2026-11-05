import React, { useState } from "react";
import "./Reservation.css"; // CSS 파일 불러오기

function Reservation() {
    const [haveBreakfast, setHaveBreakfast] = useState(true);
    const [numberOfGuest, setNumberOfGuest] = useState(1);

    const handleSubmit = (event) => {
        alert(`아침 식사 여부: ${haveBreakfast ? "예" : "아니오"}, 방문객 수: ${numberOfGuest}명`);
        event.preventDefault();
    }

    return (
        <div className="reservation-wrapper">
            <form className="reservation-card" onSubmit={handleSubmit}>

                <div className="form-group">
                    <span className="label-text">아침식사 여부</span>
                    <label className="toggle-switch">
                        <input
                            type="checkbox"
                            className="toggle-input"
                            checked={haveBreakfast}
                            onChange={(event) => {
                                setHaveBreakfast(event.target.checked);
                            }}
                        />
                        <span className="toggle-slider"></span>
                    </label>
                </div>

                <div className="form-group">
                    <label className="label-text" htmlFor="guest-input">
                        방문객 수
                    </label>
                    <input
                        id="guest-input"
                        type="number"
                        className="number-input"
                        min="1"
                        value={numberOfGuest}
                        onChange={(event) => {
                            setNumberOfGuest(event.target.value);
                        }}
                    />
                </div>

                <button type="submit" className="submit-button">
                    예약하기
                </button>
            </form>
        </div>
    );
}

export default Reservation;