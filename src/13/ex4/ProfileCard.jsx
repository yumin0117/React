import React from "react";
import Card from "./Card";
import "./Card.css";

const japanAccommodations = [
    ["jp1", "도쿄 시부야 파노라마 뷰 아파트", "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=500&q=60", "11월 20일~23일", "총액 ₩540,000", 4.96],
    ["jp2", "교토 전통 다다미 료칸 하우스", "https://images.unsplash.com/photo-1510798831971-661eb04b3739?auto=format&fit=crop&w=500&q=60", "12월 5일~7일", "총액 ₩890,000", 4.99],
    ["jp3", "오사카 도톤보리 모던 레지던스", "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=500&q=60", "11월 28일~30일", "총액 ₩320,000", 4.85],
    ["jp4", "삿포로 눈 덮인 숲속 통나무집", "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=500&q=60", "1월 15일~18일", "총액 ₩750,000", 4.93],
    ["jp5", "오키나와 프라이빗 오션뷰 빌라", "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=500&q=60", "2월 10일~13일", "총액 ₩1,150,000", 4.97],
    ["jp6", "후쿠오카 텐진 감성 스튜디오", "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=500&q=60", "12월 15일~17일", "총액 ₩210,000", 4.88],
    ["jp7", "하코네 노천탕이 있는 독채", "https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&w=500&q=60", "1월 25일~27일", "총액 ₩1,450,000", 4.98],
];

const seoulAccommodations = [
    ["kr1", "강남뷰 럭셔리 펜트하우스", "https://images.unsplash.com/photo-1600607686527-6fb886090705?auto=format&fit=crop&w=500&q=60", "11월 24일~25일", "총액 ₩650,000", 4.98],
    ["kr2", "북촌 프리미엄 한옥 스테이", "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=500&q=60", "12월 1일~3일", "총액 ₩420,000", 4.95],
    ["kr3", "홍대 빈티지 디자인 스튜디오", "https://images.unsplash.com/photo-1524758631624-e2822e304c36?auto=format&fit=crop&w=500&q=60", "11월 28일~29일", "총액 ₩150,000", 4.89],
    ["kr4", "이태원 남산타워 전망 루프탑", "https://images.unsplash.com/photo-1505873242700-f289a29e1e0f?auto=format&fit=crop&w=500&q=60", "12월 24일~26일", "총액 ₩380,000", 4.92],
    ["kr5", "실롯데타워에 있는 곳", "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=500&q=60", "1월 10일~12일", "총액 ₩550,000", 4.94],
    ["kr6", "여의도 한강 공원으로 이동", "https://images.unsplash.com/photo-1560185127-6ed189bf02f4?auto=format&fit=crop&w=500&q=60", "2월 14일~15일", "총액 ₩480,000", 4.90],
    ["kr7", "성수동 인더스트리얼 감성 로프트", "https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=500&q=60", "3월 1일~3일", "총액 ₩290,000", 4.87],
];

function ProfileCard() {
    return (
        <div className="App-container">
            <header className="Header-container">
                <div className="Header-logo">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ff385c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                    </svg>
                    <span className="Header-brand">AnyStay</span>
                </div>
            </header>

            <div className="ProfileCard-container">
                <h2 className="ProfileCard-title">일본의 인기 숙소 →</h2>
                <div className="ProfileCard-grid">
                    {japanAccommodations.map(([id, title, imageUrl, dates, price, rating]) => (
                        <Card key={id} title={title} imageUrl={imageUrl}>
                            <p>{dates}</p>
                            <p style={{ fontWeight: 600, color: '#222' }}>{price}</p>
                            <p>★ {rating}</p>
                        </Card>
                    ))}
                </div>

                <h2 className="ProfileCard-title" style={{ marginTop: '60px' }}>이번 주말에 예약 가능한 서울 숙소 →</h2>
                <div className="ProfileCard-grid">
                    {seoulAccommodations.map(([id, title, imageUrl, dates, price, rating]) => (
                        <Card key={id} title={title} imageUrl={imageUrl}>
                            <p>{dates}</p>
                            <p style={{ fontWeight: 600, color: '#222' }}>{price}</p>
                            <p>★ {rating}</p>
                        </Card>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default ProfileCard;