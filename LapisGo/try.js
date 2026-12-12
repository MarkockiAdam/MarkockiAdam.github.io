// The "Your first capture" board: lesson 2 of the app, on the middle 5x5 points.
const board = document.querySelector('.try'), answer = document.querySelector('.answer'), again = document.querySelector('.again');
const start = answer.textContent, size = 5, open = 17, white = 12, black = [7, 11, 13];

function point(p) {
  const stone = black.includes(p) ? 'b' : p === white ? 'w' : '';
  const el = document.createElement(stone ? 'span' : 'button');
  el.className = stone;
  const place = `Column ${p % size + 1}, row ${Math.floor(p / size) + 1}`;
  el.setAttribute('aria-label', `${place}, ${stone === 'b' ? 'black stone' : stone ? 'white stone' : 'empty'}`);
  if (stone) el.setAttribute('role', 'img');
  else { el.type = 'button'; el.tabIndex = p ? -1 : 0; el.onclick = () => play(p); }
  return el;
}

function play(p) {
  if (p !== open) return answer.textContent = 'Follow the lines out from the white stone. One of them is still open.';
  board.children[open].className = 'b landing-stone';
  board.children[white].className = 'w taken';
  board.inert = true;
  answer.textContent = 'Captured. A stone with no liberties is taken off the board.';
  again.hidden = false;
  again.focus({ preventScroll: true });
}

function reset() {
  board.replaceChildren(...Array.from({ length: size * size }, (_, p) => point(p)));
  board.inert = false;
  answer.textContent = start;
  again.hidden = true;
}

// One Tab stop for the whole board. The arrow keys skip over stones.
board.onkeydown = event => {
  const step = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[event.key];
  if (!step) return;
  event.preventDefault();
  const from = [...board.children].indexOf(document.activeElement);
  let x = from % size + step[0], y = Math.floor(from / size) + step[1];
  while (x >= 0 && x < size && y >= 0 && y < size) {
    const next = board.children[y * size + x];
    if (next.tagName === 'BUTTON') {
      document.activeElement.tabIndex = -1;
      next.tabIndex = 0;
      return next.focus();
    }
    x += step[0]; y += step[1];
  }
};

again.onclick = () => { reset(); board.children[0].focus({ preventScroll: true }); };
reset();
document.querySelector('#try').hidden = false;
