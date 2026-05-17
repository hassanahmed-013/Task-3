import React from 'react';

// Reusable Leaderboard Card Component
function LeaderboardCard({ rank, playerImg, name, clubLogos, awardsCount }) {
  return (
    <article className="leaderboard-card">
      <div className="card-header">
        <span>RED CARD 2018</span>
        <div className="rank-circle">{rank}</div>
      </div>
      <div className="card-body">
        <img src={playerImg} alt={name} className="card-player" />
        <div className="card-details">
          <div className="player-name">{name}</div>
          <div className="club-logos">
            {clubLogos.map((logo, idx) => (
              <img key={idx} src={logo} alt="Club Logo" className="club-logo" />
            ))}
          </div>
          <div className="awards">
            {Array.from({ length: awardsCount }).map((_, idx) => (
              <img key={idx} src="/icon_awards.png" alt="Award Star" className="award-icon" />
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

function Screen2() {
  return (
    <main className="main-content">
      <div className="screen2-container">
        <h1 className="leaderboard-title">LEADERBOARD</h1>
        
        {/* Top Player Card */}
        <LeaderboardCard 
          rank="1" 
          playerImg="/ronaldo.png" 
          name="CRISTIANO RONALDO" 
          clubLogos={['/1.png', '/premier.png']} 
          awardsCount={5} 
        />

        {/* Other entries (demonstration of vertical layout with assets) */}
        <LeaderboardCard 
          rank="2" 
          playerImg="/ronaldo.png" /* Using ronaldo as placeholder for layout demo */
          name="LIONEL MESSI" 
          clubLogos={['/2.png', '/3.png']} 
          awardsCount={4} 
        />

        <LeaderboardCard 
          rank="3" 
          playerImg="/ronaldo.png" 
          name="NEYMAR JR" 
          clubLogos={['/4.png', '/5.png']} 
          awardsCount={3} 
        />
      </div>
    </main>
  );
}

export default Screen2;
