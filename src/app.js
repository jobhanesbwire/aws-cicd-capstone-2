const express = require("express");

const app = express();
const port = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.status(200).send(`
        <!DOCTYPE html>
        <html lang="en">
        <head>
            <meta charset="UTF-8">
            <meta name="viewport" content="width=device-width, initial-scale=1.0">
            <title>AWS CI/CD Capstone</title>
            <style>
                body {
                    margin: 0;
                    min-height: 100vh;
                    display: flex;
                    justify-content: center;
                    align-items: center;
                    font-family: Arial, sans-serif;
                    background: #131a22;
                    color: white;
                }

                main {
                    max-width: 700px;
                    padding: 45px;
                    text-align: center;
                    background: #232f3e;
                    border-radius: 16px;
                    box-shadow: 0 15px 40px rgba(0,0,0,.4);
                }

                h1 {
                    color: #ff9900;
                }

                .status {
                    display: inline-block;
                    margin-top: 20px;
                    padding: 10px 18px;
                    border-radius: 20px;
                    background: #198754;
                }
            </style>
        </head>
        <body>
            <main>
                <h1>Hello from AWS CI/CD!</h1>
                <p>
                    This Node.js application was tested by AWS CodeBuild,
                    packaged as a Docker image, stored in Amazon ECR and
                    deployed to Amazon ECS Fargate through CodeDeploy.
                </p>
                <div class="status">Deployment Successful</div>
            </main>
        </body>
        </html>
    `);
});

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "healthy",
        application: "aws-cicd-capstone"
    });
});

if (require.main === module) {
    app.listen(port, "0.0.0.0", () => {
        console.log(`Application running on port ${port}`);
    });
}

module.exports = app;