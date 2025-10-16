import React from 'react';
import Card from './Card';

function App() {
  return (
    <div>
      <Card>
        <h2>Welcome!</h2>
        <p>This is a simple card component using props.children.</p>
      </Card>

      <Card>
        <button>Click Me</button>
      </Card>

      <Card>
        <img 
          src="https://via.placeholder.com/150" 
          alt="Example"
          style={{ borderRadius: '4px' }}
        />
      </Card>
    </div>
  );
}

export default App;