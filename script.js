const menuButton = document.getElementById('menu-button');
const nav = document.getElementById('nav');

menuButton.addEventListener('click', function() {
    const currentDisplay = nav.style.display;

    if (currentDisplay == 'flex') {
        nav.style.display = 'none';
    }

    else {
        nav.style.display = 'flex';
    }
});