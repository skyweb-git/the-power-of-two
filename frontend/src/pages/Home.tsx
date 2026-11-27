import logo from '../assets/logo.png';
import Header from '../components/Header';
import './Home.css';

function Home() {
  return (
    <main className="home">
      <Header />
      <div className="home__logo-wrap">
        <img
          className="home__logo"
          src={logo}
          alt=""
          aria-hidden="true"
        />
      </div>
    </main>
  );
}

export default Home;
