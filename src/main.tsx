import { createRoot } from 'react-dom/client';
import './base.css';
import Room from './room/Room';

document.body.dataset.room = 'darkroom';
createRoot(document.getElementById('root')!).render(
  <main className="side-quest" data-slug="darkroom">
    <h1 className="sr-only">Darkroom</h1>
    <Room />
  </main>,
);
