/* helper: return n unique random items from arr */
function sample(arr, n) {
  const copy = [...arr], out = [];
  while (out.length < n) out.push(copy.splice(Math.random() * copy.length | 0, 1)[0]);
  return out;
}

/* build a boolean 3×9 mask: true = number cell */
function makePattern() {
  let grid, colCnt;
  for (let tries = 0; tries < 100; tries++) {          // retry until valid
    grid   = Array.from({ length: 3 }, () => Array(9).fill(false));
    colCnt = Array(9).fill(0);

    // give each row exactly 5 numbers
    for (let r = 0; r < 3; r++) {
      const cols = sample([0,1,2,3,4,5,6,7,8], 5);
      cols.forEach(c => { grid[r][c] = true; colCnt[c]++; });
    }

    if (colCnt.every(c => c >= 1 && c <= 2)) return grid;   // success
  }
  throw new Error('Failed to build pattern');               // exceedingly rare
}

/* fill mask with numbers obeying column ranges */
function fillPattern(mask) {
  const grid = mask.map(row => row.slice());                // clone mask

  for (let c = 0; c < 9; c++) {
    const min = c === 0 ? 1   : c * 10;
    const max = c === 8 ? 90  : c * 10 + 9;
    const needed = mask.reduce((cnt, row) => cnt + (row[c] ? 1 : 0), 0);

    const nums = sample(Array.from({ length: max - min + 1 }, (_, i) => min + i), needed)
                 .sort((a, b) => a - b);

    // place numbers in rows where mask is true, keeping ascending order top→bottom
    let idx = 0;
    for (let r = 0; r < 3; r++) {
      if (mask[r][c]) grid[r][c] = nums[idx++];
      else             grid[r][c] = '';
    }
  }
  return grid;
}

/* convert grid to HTML table */
function render(grid) {
  const tbl = document.getElementById('ticket');
  tbl.innerHTML = '';
  grid.forEach(r => {
    const tr = document.createElement('tr');
    r.forEach(v => {
      const td = document.createElement('td');
      if (v === '') td.className = 'blank';
      else          td.textContent = String(v).padStart(2, '0');
      tr.appendChild(td);
    });
    tbl.appendChild(tr);
  });
}

function buildTicket() { render(fillPattern(makePattern())); }

document.getElementById('generate').addEventListener('click', buildTicket);
buildTicket();                      
function render(grid) {
  const tbl = document.getElementById('ticket');
  tbl.innerHTML = '';
  grid.forEach(r => {
    const tr = document.createElement('tr');
    r.forEach(v => {
      const td = document.createElement('td');
      if (v === '') {
        td.className = 'blank';
      } else {
        td.textContent = String(v).padStart(2, '0');
        td.className = 'number-cell';

        // ✅ Make cell clickable and toggle green class
        td.addEventListener('click', () => {
          td.classList.toggle('marked');
        });
      }
      tr.appendChild(td);
    });
    tbl.appendChild(tr);
  });
}
