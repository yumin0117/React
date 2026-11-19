import React from 'react';
import FancyBorder from '../ex1/FancyBorder';
import "./SignUpDialog.css"; // CSS 파일 경로

function Dialog(props) {
    return (
        <div className="Dialog-wrapper">
            <FancyBorder color="blue">
                <h1 className="Dialog-title">
                    {props.title}
                </h1>
                <p className="Dialog-message">
                    {props.message}
                </p>
                {props.children}
            </FancyBorder>
        </div>
    );
}

export default Dialog;