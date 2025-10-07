import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './/index.css'; // Import your styles here!

ReactDOM.createRoot(document.getElementById('root')).render(
  // StrictMode helps highlight potential problems in your code
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);