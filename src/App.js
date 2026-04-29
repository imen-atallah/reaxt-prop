import React from 'react';
import './App.css';
import PlayersList from './PlayersList';

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <h1 className="app-title">Football Players</h1>
      </header>
      <PlayersList />
    </div>
  );
}

export default App;
