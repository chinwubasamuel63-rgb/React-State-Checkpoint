import React, { Component } from 'react';
import myProfile from './asset/Profile.jpg'

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: "Chinwuba Samuel",
        bio: "Full Stack Developer with a passion for clean code.",
        imgSrc: myProfile,
        profession: "Software Engineer"
      },
      shows: false,
      mountedTime: 0
    };
    this.timer = null;
  }

  componentDidMount() {
    this.timer = setInterval(() => {
      this.setState(prevState => ({
        mountedTime: prevState.mountedTime + 1
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.timer);
  }

  toggleShow = () => {
    this.setState({ shows: !this.state.shows });
  }

  // >>> ADD THE NEW RENDER METHOD HERE <<<
  render() {
    const { person, shows, mountedTime } = this.state;

    return (
      <div style={{ 
        textAlign: 'center', 
        marginTop: '50px', 
        fontFamily: 'sans-serif',
        color: '#333' 
      }}>
        <h1 style={{ color: '#007bff' }}>Profile Checkpoint</h1>
        
        <button 
          onClick={this.toggleShow}
          style={{
            padding: '10px 25px',
            fontSize: '16px',
            cursor: 'pointer',
            backgroundColor: shows ? '#dc3545' : '#28a745',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            transition: '0.3s'
          }}
        >
          {shows ? "Hide Profile" : "Show Profile"}
        </button>

        {shows && (
          <div style={{ 
            marginTop: '30px', 
            border: 'none', 
            borderRadius: '15px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
            padding: '30px', 
            display: 'inline-block',
            backgroundColor: '#fff',
            maxWidth: '350px'
          }}>
            <img 
              src={person.imgSrc} 
              alt="profile" 
              style={{ borderRadius: '50%', width: '150px', marginBottom: '15px' }} 
            />
            <h2 style={{ margin: '10px 0' }}>{person.fullName}</h2>
            <p style={{ color: '#666', fontStyle: 'italic' }}>{person.bio}</p>
            <h4 style={{ color: '#007bff', fontWeight: 'bold' }}>{person.profession}</h4>
          </div>
        )}

        <div style={{ 
          marginTop: '40px', 
          padding: '10px',
          borderTop: '1px solid #eee',
          color: '#888' 
        }}>
          <p>Component mounted: <strong>{mountedTime}</strong> seconds ago</p>
        </div>
      </div>
    );
  }
}

export default App;