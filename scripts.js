const selector = document.getElementById('theme-selector');
const themeClassPrefix = 'theme-';

const savedTheme = localStorage.getItem('theme') || 'light';
setTheme(savedTheme);
selector.value = savedTheme;

selector.addEventListener('change', (e) => {
    setTheme(e.target.value);
});

function setTheme(themeName) {
    document.body.classList.forEach(cls => {
    if (cls.startsWith(themeClassPrefix)) {
        document.body.classList.remove(cls);
    }
    });

    document.body.classList.add(themeClassPrefix + themeName);
    localStorage.setItem('theme', themeName);
}

const typewrite = document.querySelector('.typewrite');

var i = 0;
var txt = typewrite.innerHTML;
var speed = 40;

function typeWriter() {
  if (i < txt.length) {
    typewrite.innerHTML += txt.charAt(i);
    i++;
    setTimeout(typeWriter, speed);
  }
}
typewrite.innerHTML = '';
typeWriter();