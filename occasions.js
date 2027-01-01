// Greetings and decoration for special days. On every other day this file changes nothing.
// To preview a day, add it to the address: https://ratneshkarjee.github.io/?day=2027-11-15
//
// Each line is: 'date': ['greeting', 'decoration']
// Decorations: fireworks, tricolour, blue, marigold, lamps, colours, crescent, stars, leaves, kites, tribal, quiet

// Same date every year
const EVERY_YEAR = {
  '01-01': ['Happy New Year {year}', 'fireworks'],
  '01-12': ['National Youth Day: birth anniversary of Swami Vivekananda', 'tricolour'],
  '01-23': ['Parakram Diwas: birth anniversary of Netaji Subhas Chandra Bose', 'tricolour'],
  '01-25': ["National Voters' Day", 'tricolour'],
  '01-26': ['Happy Republic Day', 'tricolour'],
  '01-30': ["Martyrs' Day: in memory of Mahatma Gandhi", 'quiet'],
  '02-28': ['National Science Day', 'stars'],
  '04-14': ['Ambedkar Jayanti: birth anniversary of Dr. B. R. Ambedkar', 'blue'],
  '04-24': ['National Panchayati Raj Day', 'tricolour'],
  '05-11': ['National Technology Day', 'stars'],
  '08-15': ['Happy Independence Day', 'tricolour'],
  '08-23': ['National Space Day', 'stars'],
  '08-29': ['National Sports Day: birth anniversary of Major Dhyan Chand', 'tricolour'],
  '09-05': ["Teachers' Day: birth anniversary of Dr. S. Radhakrishnan", 'marigold'],
  '10-02': ['Gandhi Jayanti: birth anniversary of Mahatma Gandhi', 'tricolour'],
  '10-31': ['National Unity Day: birth anniversary of Sardar Vallabhbhai Patel', 'tricolour'],
  '11-11': ['National Education Day: birth anniversary of Maulana Abul Kalam Azad', 'tricolour'],
  '11-15': ['Janjatiya Gaurav Divas: birth anniversary of Bhagwan Birsa Munda', 'tribal'],
  '11-26': ['Constitution Day', 'tricolour'],
  '12-25': ['Merry Christmas', 'stars'],
  '12-26': ['Veer Bal Diwas', 'quiet'],
};

// Dates that change every year. Source for 2027: Government of India, DoPT holiday list,
// OM F. No. 12/2/2023-JCA, 16 July 2026. Add the next year's dates when that list is published.
// Id-ul-Fitr, Id-ul-Zuha, Muharram and Id-e-Milad can move by a day with the moon.
const BY_YEAR = {
  '2027-01-14': ['Happy Makar Sankranti and Magha Bihu', 'kites'],
  '2027-01-15': ['Happy Pongal and Guru Gobind Singh Jayanti', 'marigold'],
  '2027-02-11': ['Happy Basant Panchami', 'marigold'],
  '2027-02-19': ['Shivaji Jayanti', 'marigold'],
  '2027-02-20': ['Guru Ravidas Jayanti', 'marigold'],
  '2027-03-02': ['Swami Dayananda Saraswati Jayanti', 'marigold'],
  '2027-03-05': ['Jamat-ul-Vida', 'crescent'],
  '2027-03-06': ['Happy Maha Shivratri', 'leaves'],
  '2027-03-10': ['Eid Mubarak: Id-ul-Fitr', 'crescent'],
  '2027-03-22': ['Happy Dolyatra and Holika Dahan', 'colours'],
  '2027-03-23': ['Happy Holi', 'colours'],
  '2027-03-26': ['Good Friday', 'quiet'],
  '2027-03-28': ['Happy Easter', 'stars'],
  '2027-04-07': ['Happy Ugadi, Gudi Padava and Cheti Chand', 'marigold'],
  '2027-04-14': ['Happy Vaisakhi, Vishu and Tamil New Year', 'marigold'],
  '2027-04-15': ['Happy Ram Navami. Shubho Noboborsho. Happy Bohag Bihu', 'marigold'],
  '2027-04-19': ['Mahavir Jayanti', 'leaves'],
  '2027-05-09': ['Rabindra Jayanti: birth anniversary of Rabindranath Tagore', 'marigold'],
  '2027-05-17': ['Eid Mubarak: Id-ul-Zuha', 'crescent'],
  '2027-05-20': ['Happy Buddha Purnima', 'leaves'],
  '2027-06-16': ['Muharram', 'quiet'],
  '2027-07-05': ['Happy Rath Yatra', 'marigold'],
  '2027-08-15': ['Id-e-Milad. Navroz Mubarak', 'crescent'],
  '2027-08-17': ['Happy Raksha Bandhan', 'marigold'],
  '2027-08-25': ['Happy Janmashtami', 'marigold'],
  '2027-09-04': ['Happy Ganesh Chaturthi', 'marigold'],
  '2027-09-12': ['Happy Onam', 'marigold'],
  '2027-10-06': ['Shubho Maha Saptami', 'marigold'],
  '2027-10-07': ['Shubho Maha Ashtami', 'marigold'],
  '2027-10-08': ['Shubho Maha Navami', 'marigold'],
  '2027-10-09': ['Happy Dussehra. Shubho Bijoya', 'marigold'],
  '2027-10-15': ['Maharishi Valmiki Jayanti', 'marigold'],
  '2027-10-18': ['Happy Karwa Chauth', 'crescent'],
  '2027-10-28': ['Happy Naraka Chaturdashi', 'lamps'],
  '2027-10-29': ['Happy Diwali', 'lamps'],
  '2027-10-30': ['Happy Govardhan Puja', 'lamps'],
  '2027-10-31': ['Happy Bhai Duj', 'marigold'],
  '2027-11-04': ['Happy Chhath Puja', 'lamps'],
  '2027-11-14': ['Happy Guru Nanak Jayanti', 'lamps'],
  '2027-11-24': ["Guru Teg Bahadur's Martyrdom Day", 'quiet'],
  '2027-12-12': ["Hazrat Ali's Birthday", 'crescent'],
  '2027-12-24': ['Christmas Eve', 'stars'],
};

// The New Year greeting stays up until this date in January
const NEW_YEAR_UNTIL = '01-07';

(() => {
  // Today's date in India, or the day being previewed
  const asked = new URLSearchParams(location.search).get('day');
  const today = /^\d{4}-\d\d-\d\d$/.test(asked || '') ? asked
    : new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  const year = today.slice(0, 4), day = today.slice(5);
  const found = [EVERY_YEAR[day], BY_YEAR[today]].filter(Boolean);
  if (!found.length && day <= NEW_YEAR_UNTIL) found.push(EVERY_YEAR['01-01']);
  if (!found.length) return;

  const look = found[0][1];
  const hero = document.querySelector('.hero');
  document.documentElement.classList.add('special-day');

  // Greeting, under the navigation bar
  const strip = document.createElement('p');
  strip.className = `greeting greeting-${look}`;
  strip.textContent = found.map(f => f[0].replace('{year}', year)).join('. ');
  document.querySelector('.bar').after(strip);
  // The greeting stays under the bar while scrolling, so links must stop below it
  new ResizeObserver(() => document.documentElement.style.setProperty('--strip', `${strip.offsetHeight}px`)).observe(strip);

  // A garland hanging over the top of the home picture
  const ink = '#24302a';
  const shapes = {
    flag: c => `<path d="M-12 0H12L0 24Z" fill="${c}"/>`,
    flower: c => `<path d="M0 3C-9 8 -7 20 0 27C7 20 9 8 0 3Z" fill="#3d6446"/><g fill="${c}"><circle cx="-5" r="5"/><circle cx="5" r="5"/><circle cy="-5" r="5"/><circle cy="5" r="5"/></g><circle r="3.4" fill="#a8322a"/>`,
    lamp: c => `<path d="M0 0V8" stroke-width="1"/><path d="M0 6Q7 15 0 20Q-7 15 0 6Z" fill="#f2b33d"/><path d="M-13 19Q0 24 13 19Q10 31 0 31Q-10 31 -13 19Z" fill="${c}"/>`,
    moon: c => `<path d="M0 0V5" stroke-width="1"/><path d="M5 6A10 10 0 1 0 5 25A8.5 8.5 0 1 1 5 6Z" fill="${c}"/>`,
    star: c => `<path d="M0 0V3" stroke-width="1"/><path d="M0 3L3.3 11L12 11.6L5.3 17L7.5 25L0 20.4L-7.5 25L-5.3 17L-12 11.6L-3.3 11Z" fill="${c}"/>`,
    leaf: c => `<path d="M0 0V5M0 6C-16 2 -15 18 0 30C15 18 16 2 0 6Z" fill="${c}"/><path d="M0 7V25M0 14L-6 11M0 14L6 11M0 19L-5 16M0 19L5 16" stroke-width=".8"/>`,
    kite: c => `<path d="M0 0L10 11L0 25L-10 11Z" fill="${c}"/><path d="M0 0V25M-10 11H10M0 25Q4 28 0 31Q-3 34 1 36" stroke-width=".9"/>`,
  };
  const garlands = {
    tricolour: ['flag', ['#e8862e', '#fffaf0', '#2f7a46']],
    blue: ['flag', ['#25529c', '#fffaf0', '#25529c']],
    marigold: ['flower', ['#e8862e', '#f2b33d', '#e8862e']],
    lamps: ['lamp', ['#a8502c', '#8c3a22', '#a8502c']],
    crescent: ['moon star moon', ['#d9912f', '#fffaf0', '#d9912f']],
    stars: ['star', ['#d9912f', '#fffaf0', '#a8322a']],
    leaves: ['leaf', ['#3d6446', '#d9912f', '#7d9a78']],
    kites: ['kite', ['#a8322a', '#f2b33d', '#3d6446']],
  };
  const hang = (tile, w, h) => {
    const g = document.createElement('div');
    g.className = 'garland';
    g.style.height = `${h}px`;
    g.style.backgroundImage = `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${tile}</svg>`)}")`;
    hero.querySelector('.hero-text').before(g);
  };
  if (garlands[look]) {
    const [names, colours] = garlands[look], list = names.split(' ');
    let tile = `<path d="M0 2Q126 42 252 2" fill="none" stroke="${ink}" stroke-width="1.5"/>`;
    for (let i = 0; i < 6; i++) {
      const t = (i + .5) / 6, x = t * 252, y = 2 + 80 * t * (1 - t);
      tile += `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${((.5 - t) * 24).toFixed(1)})" stroke="${ink}" stroke-width="1.2" stroke-linejoin="round" fill="none">${shapes[list[i % list.length]](colours[i % 3])}</g>`;
    }
    hang(tile, 252, 62);
  }
  if (look === 'tribal') {
    // A painted wall border: triangles, zigzag and dots
    let tile = '<rect width="120" height="38" fill="#8c3a22"/><path d="M0 36H120M0 3H120" stroke="#f8f0da" stroke-width="2"/>';
    for (let x = 0; x < 120; x += 20) tile += `<path d="M${x} 32L${x + 10} 16L${x + 20} 32Z" fill="${x % 40 ? '#f8f0da' : '#e6b04a'}"/><path d="M${x} 7L${x + 10} 14L${x + 20} 7" fill="none" stroke="#f8f0da" stroke-width="2"/><circle cx="${x + 10}" cy="27" r="2" fill="#8c3a22"/><circle cx="${x}" cy="20" r="2" fill="#f8f0da"/>`;
    hang(tile, 120, 38);
  }

  // Fireworks or Holi colours in the sky behind the figure
  const sky = { fireworks: 9, lamps: 5, colours: 9 }[look];
  if (sky) {
    const tints = look === 'colours' ? ['#c8327a', '#f2b33d', '#3f8f5a', '#3a6fb5', '#d8572a'] : ['#a8322a', '#fff4d6', '#c2571f', '#2f5d48', '#a8322a'];
    const layer = document.createElement('div');
    layer.className = 'sky';
    layer.setAttribute('aria-hidden', 'true');
    for (let i = 0; i < sky; i++) {
      let art = '';
      if (look === 'colours') {
        for (let k = 0; k < 26; k++) {
          const a = k * 2.4, r = 9 * Math.sqrt(k) * (1 + .3 * Math.sin(k * 7 + i));
          art += `<circle cx="${(Math.cos(a) * r).toFixed(1)}" cy="${(Math.sin(a) * r).toFixed(1)}" r="${(15 - k * .5).toFixed(1)}"/>`;
        }
        art = `<g fill="${tints[i % 5]}" opacity=".8">${art}</g>`;
      } else {
        for (let k = 0; k < 20; k++) {
          const long = k % 2 ? 46 : 31;
          art += `<g transform="rotate(${k * 18})"><path d="M0 -10V${-long}" stroke="${tints[i % 5]}" stroke-width="2.4" stroke-linecap="round"/><circle cy="${-long - 6}" r="2.6" fill="${tints[(i + 1 + k % 2) % 5]}"/></g>`;
        }
      }
      layer.insertAdjacentHTML('beforeend', `<svg class="burst" viewBox="-60 -60 120 120" style="animation-delay:${(i * .55).toFixed(2)}s">${art}</svg>`);
    }
    hero.querySelector('.disc').after(layer);
  }
})();
