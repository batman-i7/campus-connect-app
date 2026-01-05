# Deploying Your Application

This project is configured to be deployed using [Firebase App Hosting](https://firebase.google.com/docs/hosting/app-hosting).

## Deployment Steps

1.  **Commit Changes**: Make sure all your file changes are saved and committed to your Git repository.

2.  **Connect Firebase Project**: Ensure your local environment is connected to the correct Firebase project. If you haven't configured this, you can usually do so through the Firebase Studio interface or by using the Firebase CLI (`firebase use <your-project-id>`).

3.  **Deploy**: To deploy your application, you can either use the "Deploy" button provided within the Firebase Studio UI or run the following command in your terminal:

    ```bash
    firebase deploy --only apphosting
    ```

This command will build your Next.js application and deploy it to a live URL managed by Firebase. After the deployment is successful, the CLI or the UI will provide you with the URL to your live app.
