// Configuration
const PHONE_NUMBER = '+221773563260';
const EMAIL = 'sidney4work@gmail.com';

// Menu actif au scroll
const links = document.querySelectorAll('.menu a');
const sections = [...links].map(a => document.querySelector(a.getAttribute('href')));

const onScroll = () => {
    const y = scrollY + 100