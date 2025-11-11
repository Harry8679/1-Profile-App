import './App.css'
import ProfileCard from './components/ProfileCard';

function App() {
  const sportifs = [
    {
      id: 1,
      name: 'Steph Curry',
      job: 'NBA Player',
      image: 'https://cdn.nba.com/headshots/nba/latest/1040x760/201939.png'
    },
    {
      id: 2,
      name: 'PEA',
      job: 'Football Player',
      image: 'https://s.hs-data.com/bilder/spieler/gross/124897.jpg'
    },
    {
      id: 3,
      name: 'Samuel Eto\'o',
      job: 'Football Player',
      image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fb/Samuel_2011.jpg/250px-Samuel_2011.jpg'
    },
    {
      id: 4,
      name: 'DD',
      job: 'Football Player',
      image: 'https://m.media-amazon.com/images/M/MV5BMjU3YThlODYtMzVmYy00NDZjLWIxMjMtZDQzODg2ZjMzMjFhXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg'
    },
  ];

  return (
    <div>
      {sportifs.map(({ id, ...sportif }) => (
        <ProfileCard key={id} {...sportif} />
      ))}
    </div>
  )
}

export default App;
