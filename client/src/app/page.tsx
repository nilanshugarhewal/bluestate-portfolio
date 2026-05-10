import Link from "next/link";
import "./Home.scss";

export default function Home() {
  return (
    <div className="home-page">

      <div className="home-container home-container-1">
        <div className="home-navbar-group-1"></div>
        <div className="home-navbar-group-2">

          <div className="navbar-links navbar-links-left">
            <Link className="navbar-link" href="/about">
              <div className="about">About</div>
            </Link>
            <Link className="navbar-link" href="/collections">
              <div className="collections-link">Collections</div>
            </Link>
            <Link className="navbar-link" href="/contact">
              <div className="contact">Contact</div>
            </Link>
          </div>
        </div>
      </div>

      <div className="home-container home-container-2">
        <p className="artist-name">BlueState</p>
        <p className="year-created">@2026</p>
      </div>

      <div className="home-container home-container-3">
        <div className="home-content-group-1"></div>
        <div className="home-content-group-2">
          <div className="navbar-links navbar-links-right">
            <Link className="navbar-link" href="https://youtube.com/@nilanshuu">
              <div className="youtube-link">YouTube</div>
            </Link>
            <Link className="navbar-link" href="https://beat22.com/@nilanshuu">
              <div className="beat22-link">Beat22</div>
            </Link>
            <Link className="navbar-link" href="https://instagram.com/nilanshuu">
              <div className="instagram-link">Instagram</div>
            </Link>
          </div>
        </div>
      </div>

    </div>
  );
}
