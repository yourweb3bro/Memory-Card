export const GameHeader = ({ score, moves, onReset }) => {
    return (
        <div className="game-header">
        <h1> Memory Card Game </h1>
        <div className="stats">
            <div className="stat-item">
                <span className="stat-label">Score:</span> {" "} <span className="stat-value"> {score} </span>
            </div>

            <div className="stat-item">
                <span className="stat-label">Moves:</span> {" "} <span className="stat-value"> {moves} </span>
            </div>
        </div>

        <button className="reset-btn" onClick={onReset}> <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                         <path d="M0.75 9.75C0.75 14.7206 4.77944 18.75 9.75 18.75C14.7206 18.75 18.75 14.7206 18.75 9.75C18.75 4.77944 14.7206 0.75 9.75 0.75C6.54275 0.75 3.72733 2.42765 2.13341 4.95327M1.04339 0.75076L1.21556 2.80452C1.33958 4.28384 1.40159 5.02349 1.88359 5.43914C2.36559 5.85479 3.07673 5.78185 4.49899 5.63595L6.54339 5.42625" stroke="currentColor" stroke-width="currentStroke" stroke-linecap="round" stroke-linejoin="round"/>
                                                         </svg>
        </button>
    </div>
    );
};