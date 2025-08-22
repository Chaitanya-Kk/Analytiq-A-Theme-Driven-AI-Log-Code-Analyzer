# Analytiq: Theme-Driven Log Analyzer

This is a Next.js application built in Firebase Studio. It's an AI-powered tool that analyzes system logs and developer code, providing themed commentary from distinct AI personas.

## Running the Project Locally

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Set Up Environment Variables:**
    Create a `.env` file in the root of the project and add your Google AI API key:
    ```
    GEMINI_API_KEY=YOUR_API_KEY
    ```

3.  **Run the Development Server:**
    ```bash
    npm run dev
    ```
    Open [http://localhost:9002](http://localhost:9002) to view the application in your browser.

## How to Deploy to Vercel

Deploying this application is a simple, two-step process: first, you push the code to a GitHub repository, and then you import that repository into Vercel.

### Step 1: Push to GitHub

1.  **Create a new repository on GitHub.** You can do this on the [GitHub website](https://github.com/new).
2.  **Initialize Git in your project folder**, commit your files, and push them to your new repository. Open your terminal in the project directory and run the following commands:
    ```bash
    # Initialize a new git repository
    git init -b main

    # Add all files to be tracked
    git add .

    # Commit the files with a message
    git commit -m "Initial commit"

    # Add your new GitHub repository as the remote origin
    # Replace <YOUR_GITHUB_REPO_URL> with the URL of the repo you created
    git remote add origin <YOUR_GITHUB_REPO_URL>

    # Push your code to the main branch on GitHub
    git push -u origin main
    ```

### Step 2: Deploy on Vercel

1.  **Sign up or Log in to Vercel.** You can [sign up for a free account](https://vercel.com/signup) using your GitHub account.
2.  **Import Your Project.** Once logged in, click the "Add New..." button and select "Project."
3.  **Connect to Your GitHub Repository.** Vercel will ask you to import a Git Repository. Find the GitHub repository you just created and click "Import."
4.  **Configure Environment Variables.** Vercel will automatically detect that this is a Next.js project. The only manual step is to add your `GEMINI_API_KEY`.
    *   Expand the "Environment Variables" section.
    *   Add a new variable with the **Name** `GEMINI_API_KEY`.
    *   For the **Value**, paste your actual Google AI API key.
5.  **Deploy.** Click the "Deploy" button. Vercel will now build and deploy your application. Once it's finished, you'll be given a public URL where you can access your live site!
