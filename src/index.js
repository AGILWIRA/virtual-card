import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import reportWebVitals from './reportWebVitals';

const socialMedia = [
  { name: 'linkedin', icon: 'fa-linkedin', href: 'https://www.linkedin.com/in/agilwira/' },
  { name: 'github', icon: 'fa-github', href: 'https://github.com/agilwira' },
  { name: 'instagram', icon: 'fa-instagram', href: 'https://www.instagram.com/agilwira_/' },
];

function App() {
  return (
    <div className="card">
      <div className="top">
        <Header />
        <Identity />
      </div>
      <div className="bottom">
        <Biodata />
        <Highlight />
      </div>
    </div>
  );
}

function SocialButton({ icon ,link }) {
  return (
    <>
      <button onClick={() => window.open(link, '_blank')}>
        <i className={`fa ${icon}`}></i>
      </button>
    </>
  );
}

function Badge({ text }) {
  return (
    <button>
      <div className='height'>
        {text}
      </div>
    </button>
  ); 
}

function Header() {
  const middleIndex = Math.floor(socialMedia.length / 2);
  const socialLeft = socialMedia.slice(0, middleIndex);
  const socialRight = socialMedia.slice(middleIndex);
  return (
    <>
    <div className="social-buttons">
      {socialLeft.map((media) => (
        <SocialButton key={media.name} icon={media.icon} link={media.href} />
      ))}
    </div>
    <div className="social-buttons right">
      {socialRight.map((media) => (
        <SocialButton key={media.name} icon={media.icon} link={media.href} />
      ))}
    </div>
    </>
  );
}

function Identity() {
  return (
    <div className="text">
      <div className="name-wrapper">
        <div className='name'>Black Cat</div>
      </div>
      <div className="title">Cat Engineering</div>
    </div>
  )
}

function Biodata() {
  return (
  <div className="desc">
    <p>My Name is <b>Black Cat</b>, and I'm a Engineer and leader of Cat Engineering</p>
    <p>Im a AI Anthusiast and im so proud to be here as leader, my team was so good i learn every time with them</p>
  </div>
  )
}

function Highlight() {
  return (
    <div className='buttons'>
      <Badge text="Software Engineer" />
      <Badge text=" AI Anthusiast " />
      <Badge text="Computer Science" />
    </div>
  )
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
