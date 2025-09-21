const toggleButton = document.getElementById('toggleButton');
const toggleText = document.getElementById('toggleText');
const body = document.body;

toggleButton.addEventListener('click', () => {
    if (body.classList.contains('dark-mode')) {
        body.classList.remove('dark-mode'); // it changes to light mode
        body.classList.add('light-mode');
        toggleText.classList.remove('fa-sun'); // It changes the icon to the moon
        toggleText.classList.add('fa-moon');
        localStorage.setItem('mode', 'light'); // keep the saved theme in local storage
    } else {
        body.classList.remove('light-mode'); // it changes to dark mode
        body.classList.add('dark-mode');
        toggleText.classList.remove('fa-moon'); // it changes the icon to the sun
        toggleText.classList.add('fa-sun');
        localStorage.setItem('mode', 'dark');
    }
});

