const loginForm = document.getElementById('loginForm');
loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    const password = document.getElementById('logPassword').value;
    const captcha = grecaptcha.getResponse();

    if (!captcha) {
        alert("Please complete the CAPTCHA.");
        return;
    }

    const data = {
        email: email,
        password: password,
        captcha: captcha
    };

    fetch('/login', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(data)
    })
    .then(res => res.json())
    .then(data => {
        if (data.error) {
            alert(data.error);
            grecaptcha.reset();
        } else if (data.redirect) {
            window.location.href = data.redirect;  
        }
    })
    .catch(error => console.error('Error:', error));
});

