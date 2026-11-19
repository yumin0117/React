import React, { useState } from 'react';
import Dialog from './Dialog';

function SignUpDialog(props) {
    const [nickname, setNickname] = useState('');

    const handleChange = (event) => {
        setNickname(event.target.value);
    }

    const handleSignUp = () => {
        if(nickname.trim() === '') {
            alert('닉네임을 먼저 입력해 주세요 🚀');
            return;
        }
        alert(`환영합니다, ${nickname} 탐사 대원님! 🪐`);
    }

    return (
        <Dialog
            title="화성 탐사 프로그램"
            message="탐사선에 탑승하려면 닉네임을 입력해 주세요.">
            <input
                className="Dialog-input"
                placeholder="닉네임 입력"
                value={nickname}
                onChange={handleChange}
            />
            <button className="Dialog-button" onClick={handleSignUp}>
                탑승하기
            </button>
        </Dialog>
    );
}

export default SignUpDialog;