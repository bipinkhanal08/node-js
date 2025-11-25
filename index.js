const http = require('http')
const server = http.createServer((req,res)=>{
    res.setHeader('Content-Type','text/html')

    if(req.url === '/'){
        res.write(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Home Page</title>

    <style>
        body{
            margin:0;
            font-family: Arial, sans-serif;
            background:#f2f2f2;
        }

        .navbar{
            background:#1877f2;
            color:white;
            padding:15px 20px;
            display:flex;
            justify-content:space-between;
            align-items:center;
        }

        .navbar h2{
            margin:0;
        }

        .navbar a{
            color:white;
            text-decoration:none;
            margin-left:20px;
            font-size:16px;
            font-weight:bold;
        }

        .hero{
            background:white;
            padding:60px 20px;
            text-align:center;
            border-bottom:1px solid #ddd;
        }

        .hero h1{
            font-size:40px;
            margin-bottom:10px;
            color:#1877f2;
        }

        .hero p{
            font-size:18px;
            color:#555;
            margin-bottom:20px;
        }

        .hero button{
            padding:12px 20px;
            background:#1877f2;
            color:white;
            border:none;
            border-radius:6px;
            font-size:16px;
            cursor:pointer;
        }

        .section{
            width:85%;
            max-width:900px;
            margin:30px auto;
            background:white;
            padding:20px;
            border-radius:10px;
            box-shadow:0 0 8px rgba(0,0,0,0.1);
        }

        .section h2{
            margin:0 0 10px 0;
            color:#1877f2;
        }

        .footer{
            text-align:center;
            margin-top:40px;
            padding:15px;
            background:#1877f2;
            color:white;
        }
    </style>

</head>
<body>

    <!-- Navigation Bar -->
    <div class="navbar">
        <h2>My Website</h2>
        <div>
            <a href="home.html">Home</a>
            <a href="about.html">About</a>
        </div>
    </div>

    <!-- Hero Section -->
    <div class="hero">
        <h1>Welcome to My Website</h1>
        <p>
            This is a simple and clean home page created using only HTML and CSS.
        </p>
        <button>Learn More</button>
    </div>

    <!-- Content Section -->
    <div class="section">
        <h2>About This Site</h2>
        <p>
            This website is designed to practice HTML and CSS layouts. It contains a home page and an about page,
            both simple but modern-looking. You can connect these pages together using links in the navigation bar.
        </p>
    </div>

    <div class="section">
        <h2>Latest Updates</h2>
        <p>✔ Added new About page<br>✔ Clean header and footer<br>✔ Responsive and simple design</p>
    </div>

    <div class="footer">© 2025 My Website — All Rights Reserved</div>

</body>
</html>
`)
res.end()
    }
    else if (req.url === '/about'){
        res.write(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>About Page</title>

    <style>
        body{
            margin:0;
            font-family: Arial, sans-serif;
            background:#f2f2f2;
        }

        .header{
            background:#1877f2;
            color:white;
            padding:20px;
            text-align:center;
            font-size:28px;
            font-weight:bold;
        }

        .container{
            width:85%;
            max-width:900px;
            margin:30px auto;
            background:white;
            padding:20px;
            border-radius:10px;
            box-shadow:0 0 10px rgba(0,0,0,0.1);
        }

        .profile{
            text-align:center;
        }

        .profile img{
            width:120px;
            height:120px;
            border-radius:50%;
            border:3px solid #1877f2;
        }

        h2{
            text-align:center;
            margin-top:10px;
        }

        p{
            color:#333;
            line-height:1.6;
            font-size:16px;
        }

        .info-box{
            margin-top:25px;
            padding:15px;
            border-radius:8px;
            background:#f7f7f7;
        }

        .info-box h3{
            margin:0 0 10px 0;
            color:#1877f2;
        }

        .footer{
            text-align:center;
            margin-top:40px;
            padding:15px;
            background:#1877f2;
            color:white;
        }
    </style>
</head>
<body>

    <div class="header">About Me</div>

    <div class="container">

        <div class="profile">
            <img src="https://via.placeholder.com/120" alt="Profile">
        </div>

        <h2>Bipin Khanal</h2>

        <p>
            Hi! I am Bipin, a passionate learner and web developer. I love creating web pages,
            building servers with Node.js, and improving my coding skills every day.
        </p>

        <div class="info-box">
            <h3>Background</h3>
            <p>
                I am currently learning HTML, CSS, JavaScript, and backend development.
                My interests include frontend design, APIs, and database systems.
            </p>
        </div>

        <div class="info-box">
            <h3>Skills</h3>
            <p>
                ● HTML & CSS<br>
                ● JavaScript (Basics)<br>
                ● Node.js (Beginner)<br>
                ● Basic Web Server Concepts
            </p>
        </div>

        <div class="info-box">
            <h3>Contact</h3>
            <p>
                Email: bipin@example.com<br>
                Location: Kathmandu, Nepal
            </p>
        </div>

    </div>

    <div class="footer">© 2025 Bipin — All Rights Reserved</div>

</body>
</html>
`)
res.end()
    }
    else{
        res.write(`<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>404 Error</title>

    <style>
        body{
            margin:0;
            background:#f2f2f2;
            font-family: Arial, sans-serif;
            display:flex;
            height:100vh;
            justify-content:center;
            align-items:center;
        }

        .error-box{
            background:white;
            width:85%;
            max-width:450px;
            text-align:center;
            padding:30px;
            border-radius:12px;
            box-shadow:0 0 10px rgba(0,0,0,0.15);
        }

        h1{
            font-size:80px;
            margin:0;
            color:#1877f2;
            font-weight:bold;
        }

        h2{
            margin:10px 0;
            font-size:26px;
            color:#333;
        }

        p{
            color:#555;
            font-size:16px;
            margin-bottom:20px;
        }

        .btn{
            background:#1877f2;
            padding:12px 20px;
            color:white;
            border:none;
            border-radius:6px;
            font-size:16px;
            text-decoration:none;
        }
    </style>

</head>
<body>

    <div class="error-box">
        <h1>404</h1>
        <h2>Page Not Found</h2>
        <p>The page you are trying to access doesn't exist or has been moved.</p>
        
        <a href="home.html" class="btn">Go Back Home</a>
    </div>

</body>
</html>
`)
        res.end()
    }
})
const port = 3000
server.listen(port,()=>{
    console.log('Server is found in 3000')
})