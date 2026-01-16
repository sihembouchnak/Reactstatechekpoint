import React from 'react';
import './App.css';

class App extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      person: {
        fullName: "Sihem Bouchnak",
        bio: "Passionate React developer and GOMYCODE student learning web development",
        imgSrc: "https://via.placeholder.com/150",
        profession: "Student Developer"
      },
      shows: false,
      elapsedTime: 0
    };
  }

  componentDidMount() {
    // Start interval to track time since component mounted
    this.interval = setInterval(() => {
      this.setState(prevState => ({
        elapsedTime: prevState.elapsedTime + 1
      }));
    }, 1000);
  }

  componentWillUnmount() {
    // Clear interval when component unmounts
    clearInterval(this.interval);
  }

  toggleShow = () => {
    this.setState(prevState => ({
      shows: !prevState.shows
    }));
  }

  render() {
    const { person, shows, elapsedTime } = this.state;

    return (
      <div className="App">
        <header className="App-header">
          <h1>React State Checkpoint</h1>
          
          <div className="time-display">
            <h3>Time since component mounted: {elapsedTime} seconds</h3>
          </div>

          <button onClick={this.toggleShow} className="toggle-button">
            {shows ? 'Hide Profile' : 'Show Profile'}
          </button>

          {shows && (
            <div className="profile-card">
              <img src={person.imgSrc} alt={person.fullName} className="profile-img" />
              <h2>{person.fullName}</h2>
              <p className="profession">{person.profession}</p>
              <p className="bio">{person.bio}</p>
            </div>
          )}
        </header>
      </div>
    );
  }
}

export default App;
