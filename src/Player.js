import React from 'react';
import { Card } from 'react-bootstrap';
import './App.css';

const Player = ({ name, team, nationality, jerseyNumber, age, imageUrl }) => {
  return (
    <Card className="player-card">
      <Card.Img
        variant="top"
        src={imageUrl}
        alt={name}
        className="player-image"
      />
      <Card.Body className="player-info">
        <Card.Title className="player-name">{name}</Card.Title>
        <div className="player-details">
          <div className="detail-item">
            <span className="detail-label">Team:</span>
            <span className="detail-value">{team}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Nationality:</span>
            <span className="detail-value">{nationality}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Age:</span>
            <span className="detail-value">{age} years</span>
          </div>
        </div>
        <div className="jersey-number">
          #{jerseyNumber}
        </div>
      </Card.Body>
    </Card>
  );
};

Player.defaultProps = {
  name: "Unknown Player",
  team: "Unknown Team",
  nationality: "Unknown",
  jerseyNumber: 0,
  age: 0,
  imageUrl: "https://via.placeholder.com/300x250/1e3a8a/ffffff?text=Player"
};

export default Player;