// DataGuard — shared site behaviour

document.addEventListener('DOMContentLoaded', function () {

    // Mobile nav toggle
    var menuBtn = document.getElementById('menuBtn');
    var navLinks = document.getElementById('navLinks');

    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', function () {
            navLinks.classList.toggle('open');
        });

        // Close the menu after a link is tapped (mobile)
        navLinks.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                navLinks.classList.remove('open');
            });
        });
    }

    // Basic client-side handling for the auth forms so the pages
    // don't dead-end when there's no backend wired up yet.
    var loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function (e) {
            e.preventDefault();
            alert('Login form captured. Connect this form to your backend to authenticate users.');
        });
    }

    var registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function (e) {
            e.preventDefault();
            alert('Registration form captured. Connect this form to your backend to create accounts.');
        });
    }

});
