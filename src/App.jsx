import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { useEffect } from 'react';
import OtterGame from './components/OtterGame';
import Resume from './components/Resume';
import './styles/main.css';

function Home() {
  useEffect(() => {
    // Load Tableau script
    const script = document.createElement('script');
    script.src = 'https://public.tableau.com/javascripts/api/viz_v1.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      // Cleanup
      document.body.removeChild(script);
    };
  }, []);
  return (
    <div className="homebg">
      <div className="container">
        <h1>Welcome to the IS201 Demo Application</h1>

        {/* Navigation Menu */}
        <nav className="nav-menu">
          <ul>
            <li className="navigate" id="top">
              <Link to="/" title="Home Page">Home</Link>
            </li>
            <li className="navigate">
              <Link to="/resume" title="Resume Page">Resume</Link>
            </li>
            <li className="navigate">
              <Link to="/game" title="Otter Swim Game">Play Game</Link>
            </li>
            <span className="separator">|</span>
            <li className="navigate">
              <a href="#habitat">Habitat</a>
            </li>
            <li className="navigate">
              <a href="#fun-facts">Fun Facts</a>
            </li>
          </ul>
        </nav>

        <div className="content">
          <h4>Otter Amazement</h4>
          <p>This is Berry the Otter!</p>
          <img src="/otter.jpg" alt="Cute Otter" height="150" />
          <p>Enjoy the cuteness of otters!</p>
        </div>

        {/* Fun Facts and Habitat Sections */}
        <div className="sections">
          <section id="fun-facts">
            <h3><span className="bold">Fun Facts</span></h3>
            <ul>
              <li>Otters have webbed feet for swimming.</li>
              <li>They use tools to open shellfish.</li>
              <li>Otters hold hands while sleeping to stay together.</li>
            </ul>
            <iframe
              width="1136"
              height="639"
              src="https://www.youtube.com/embed/8O8iEz2p7rQ"
              title="Otter Moms Wrap Their Babies in Seaweed Blankets | The Dodo"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            ></iframe>
          </section>

          <section id="habitat">
            <h3><span className="bold">Habitat</span></h3>
            <ul>
              <li>Otters are found in rivers, lakes, and coastal areas.</li>
              <li>They prefer clean, unpolluted water.</li>
            </ul>
          </section>

          <section id="tableau">
            <h3><span className="bold">Statistics</span></h3>
            <div className='tableauPlaceholder' id='viz1765409415013' style={{position: 'relative', width: '100%', minHeight: '800px'}}>
              <noscript>
                <a href='#'>
                  <img alt='Sea Otters (2) ' src='https://public.tableau.com/static/images/NG/NG8F2YD64/1_rss.png' style={{border: 'none'}} />
                </a>
              </noscript>
              <object className='tableauViz' style={{display:'none'}}>
                <param name='host_url' value='https%3A%2F%2Fpublic.tableau.com%2F' />
                <param name='embed_code_version' value='3' />
                <param name='path' value='shared&#47;NG8F2YD64' />
                <param name='toolbar' value='yes' />
                <param name='static_image' value='https://public.tableau.com/static/images/NG/NG8F2YD64/1.png' />
                <param name='animate_transition' value='yes' />
                <param name='display_static_image' value='yes' />
                <param name='display_spinner' value='yes' />
                <param name='display_overlay' value='yes' />
                <param name='display_count' value='yes' />
                <param name='language' value='en-US' />
                <param name='filter' value='publish=yes' />
              </object>
            </div>
          </section>

          <div className="back-to-top">
            <a href="#top">Back to Top</a>
          </div>
        </div>
      </div>

      <footer>© 2024 IS201 Demo Application</footer>
    </div>
  );
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/game" element={<OtterGame />} />
      </Routes>
    </Router>
  );
}

export default App;
