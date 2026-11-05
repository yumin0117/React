import React from "react";
import "./AttendanceCardBook.css";

const students = [
    {
        id: 1,
        name: "Inje",
        grade: 1,
        major: "인공지능소프트웨어",
        avatar: "https://randomuser.me/api/portraits/men/1.jpg"
    },
    {
        id: 2,
        name: "Steve",
        grade: 2,
        major: "시각디자인",
        avatar: "https://randomuser.me/api/portraits/men/2.jpg"
    },
    {
        id: 3,
        name: "Bill",
        grade: 1,
        major: "전기전자공학",
        avatar: "https://randomuser.me/api/portraits/men/3.jpg"
    },
    {
        id: 4,
        name: "Jeff",
        grade: 4,
        major: "국어국문학",
        avatar: "https://randomuser.me/api/portraits/men/4.jpg"
    }
];

function AttendanceCardBook(props) {
    return(
        <div className="attendance-wrapper">
            <div className="attendance-container">
                <div className="header-section">
                    <h2 className="title">학생출석부</h2>
                    <p className="subtitle">전체 학생의 출석 현황입니다.</p>
                </div>

                <div className="card-grid">
                    {students.map(student => (
                        <div key={student.id} className="student-card">
                            <div className="avatar-wrapper">
                                <img
                                    src={student.avatar}
                                    alt={`${student.name} 프로필`}
                                    className="student-avatar"
                                />
                                <div className="status-dot"></div>
                            </div>

                            <div className="student-info">
                                <h3 className="student-name">{student.name}</h3>
                                <p className="student-meta">{student.major} · {student.grade}학년</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default AttendanceCardBook;