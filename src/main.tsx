import { createRoot } from 'react-dom/client';
import './base.css';
import Room from './room/Room';

document.body.dataset.room = 'darkroom';
createRoot(document.getElementById('root')!).render(
  <main className="side-quest" data-slug="darkroom">
    <h1 className="sr-only">Darkroom: Take a photo, then develop it by hand under a red light.</h1>
    <nav className="room-nav" aria-label="About this page"><a href="https://github.com/priyanshu-mishra">By Priyanshu Mishra</a><a href="https://github.com/priyanshu-mishra/darkroom-simulator">Code</a></nav>
    <Room />
  </main>,
);
