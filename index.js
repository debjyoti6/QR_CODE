const express = require("express");
const QRCode = require("qrcode");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.urlencoded({ extended: true }));

// Home Page
app.get("/", (req, res) => {
  res.send(`
  <!DOCTYPE html>
  <html>
  <head>
    <title>QR Generator</title>
    <style>
      body {
        margin: 0;
        font-family: Arial, sans-serif;
        height: 100vh;
        display: flex;
        justify-content: center;
        align-items: center;
        background: linear-gradient(135deg, #ff9ecf, #ff5fa2);
      }

      .container {
        background: white;
        padding: 40px;
        border-radius: 15px;
        box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        text-align: center;
        width: 350px;
      }

      h2 {
        color: #ff2e88;
        margin-bottom: 20px;
      }

      input {
        width: 100%;
        padding: 12px;
        margin-bottom: 15px;
        border-radius: 8px;
        border: 1px solid #ccc;
        font-size: 14px;
      }

      button {
        width: 100%;
        padding: 12px;
        background-color: #ff2e88;
        border: none;
        color: white;
        font-size: 16px;
        border-radius: 8px;
        cursor: pointer;
        transition: 0.3s;
      }

      button:hover {
        background-color: #e60073;
      }

      footer {
        margin-top: 20px;
        font-size: 12px;
        color: #777;
      }
    </style>
  </head>
  <body>
    <div class="container">
      <h2>QR Code Generator</h2>
      <form method="POST" action="/generate">
        <input type="text" name="url" placeholder="Enter website URL" required />
        <button type="submit">Generate QR</button>
      </form>
      <footer>Built with Node.js</footer>
    </div>
  </body>
  </html>
  `);
});

// Generate QR Page
app.post("/generate", async (req, res) => {
  let userUrl = req.body.url;

  if (!userUrl.startsWith("http")) {
    userUrl = "https://" + userUrl;
  }

  try {
    const qrImage = await QRCode.toDataURL(userUrl);

    res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Your QR Code</title>
      <style>
        body {
          margin: 0;
          font-family: Arial, sans-serif;
          height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg, #ff9ecf, #ff5fa2);
        }

        .container {
          background: white;
          padding: 40px;
          border-radius: 15px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
          text-align: center;
          width: 350px;
        }

        h3 {
          color: #ff2e88;
        }

        img {
          margin-top: 15px;
          width: 200px;
        }

        a {
          display: inline-block;
          margin-top: 20px;
          text-decoration: none;
          color: white;
          background: #ff2e88;
          padding: 10px 20px;
          border-radius: 8px;
        }

        a:hover {
          background: #e60073;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h3>QR Code for:</h3>
        <p>${userUrl}</p>
        <img src="${qrImage}" />
        <br/>
        <a href="/">Generate Another</a>
      </div>
    </body>
    </html>
    `);
  } catch (err) {
    res.send("Error generating QR");
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log("Server running on port " + PORT);
});
