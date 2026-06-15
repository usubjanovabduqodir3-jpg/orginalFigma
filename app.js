
const darkBtn = document.querySelector('.btn-dark');
const lightBtn = document.querySelector('.btn-light');
const body = document.body;

const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.add('dark');
}

darkBtn.addEventListener('click', () => {
    body.classList.add('dark');
    localStorage.setItem('theme', 'dark');
});

lightBtn.addEventListener('click', () => {
    body.classList.remove('dark');
    localStorage.setItem('theme', 'light');
});



document.querySelectorAll('.likeBtn').forEach(btn => {
    btn.addEventListener('click', () => {
        btn.classList.toggle('liked');
        const heart = btn.querySelector('h4');
        if (heart) {
            heart.textContent = btn.classList.contains('liked') ? '❤️' : '💛';
        }
    });
});

const productInp = document.querySelector('#productInp');
const cards = document.querySelectorAll('.CarCard');

productInp.addEventListener('input', () => {
  const value = productInp.value.toLowerCase().trim();

  cards.forEach(CarCard => {
    const title = CarCard.querySelector('h3').textContent.toLowerCase();

    // Agar karta "hidden" klassida bo'lsa va qidiruv bo'sh bo'lsa – yashiramiz
    const isHiddenByDefault = CarCard.classList.contains('hidden');

    if (value === '') {
      // Qidiruv bo'sh bo'lganda asl holatga qaytamiz
      if (!expanded && isHiddenByDefault) {
        CarCard.style.display = 'none';
      } else {
        CarCard.style.display = 'flex';
      }
    } else {
      // Qidiruv bo'yicha filtrlash
      if (title.includes(value)) {
        CarCard.style.display = 'flex';
      } else {
        CarCard.style.display = 'none';
      }
    }
  });
});


const btn = document.querySelector('.btn');
const hiddenCards = document.querySelectorAll('.card.hidden');
let expanded = false;

btn.addEventListener('click', () => {
  expanded = !expanded;

  hiddenCards.forEach(card => {
    if (expanded) {
      card.classList.remove('hidden');
    } else {
      card.classList.add('hidden');
    }
  });

  if (expanded) {
    btn.textContent = 'Close ▴';
  } else {
    btn.textContent = 'See all ▾';
  }
});     