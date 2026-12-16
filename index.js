
const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, {
        'Content-Type': 'text/html; charset=utf-8'
    });

    res.end(`
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>MVARA Chat</title>
<style>
* { box-sizing: border-box; }
body {
    margin: 0;
    font-family: Arial, sans-serif;
    background: #eef2f7;
}
header {
    background: #075e54;
    color: white;
    padding: 22px;
    text-align: center;
}
header h1 { margin: 0; font-size: 30px; }
header p { margin-bottom: 0; }
.container {
    max-width: 650px;
    margin: 35px auto;
    padding: 20px;
}
.card {
    background: white;
    padding: 25px;
    border-radius: 15px;
    box-shadow: 0 3px 12px #0001;
}
h2 { color: #075e54; }
input {
    width: 100%;
    padding: 14px;
    margin: 9px 0;
    border: 1px solid #ddd;
    border-radius: 8px;
    font-size: 16px;
}
button {
    width: 100%;
    padding: 14px;
    margin-top: 12px;
    background: #075e54;
    color: white;
    border: none;
    border-radius: 8px;
    font-size: 17px;
    cursor: pointer;
}
footer {
    text-align: center;
    color: #777;
    margin-top: 25px;
}
</style>
</head>
<body>
<header>
    <h1>MVARA</h1>
    <p>One Chat, All Devices</p>
</header>

<div class="container">
    <div class="card">
        <h2>Welcome to MVARA!</h2>
        <p>Connect with friends and family.</p>

        <h3>Create your account</h3>
        <input type="text" placeholder="Your full name">
        <input type="email" placeholder="Email address">
        <input type="password" placeholder="Create password">
        <button onclick="alert('Registration will be activated soon!')">
            Sign Up
        </button>

        <p style="text-align:center">Already have an account?</p>
        <button onclick="alert('Login will be activated soon!')">
            Login
        </button>
    </div>
    <footer>© 2026 MVARA Chat</footer>
</div>
</body>
</html>
    `);
});

server.listen(3000, '0.0.0.0', () => {
    console.log('MVARA iri gukora kuri port 3000');
});
0+0

