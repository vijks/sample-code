# Deploying the Application to Heroku

This guide will walk you through deploying the application to Heroku.

## Prerequisites

*   A Heroku account
*   The Heroku CLI installed and authenticated
*   Git installed

## Backend Deployment

1.  **Create a Heroku app:**
    ```bash
    heroku create your-app-name-backend
    ```

2.  **Add a Procfile:**
    Create a `Procfile` in the `server` directory with the following content:
    ```
    web: node index.js
    ```

3.  **Set environment variables:**
    You need to set the `MONGODB_URI` and `JWT_SECRET` environment variables on Heroku.
    ```bash
    heroku config:set MONGODB_URI=your_mongodb_uri -a your-app-name-backend
    heroku config:set JWT_SECRET=your_jwt_secret -a your-app-name-backend
    ```

4.  **Push to Heroku:**
    Commit your changes and push the `server` directory to Heroku.
    ```bash
    git subtree push --prefix server heroku master
    ```

## Frontend Deployment

1.  **Create a Heroku app:**
    ```bash
    heroku create your-app-name-frontend
    ```

2.  **Add a buildpack:**
    You need to use the `create-react-app` buildpack.
    ```bash
    heroku buildpacks:set mars/create-react-app -a your-app-name-frontend
    ```

3.  **Push to Heroku:**
    Commit your changes and push the `client` directory to Heroku.
    ```bash
    git subtree push --prefix client heroku master
    ```

## After Deployment

After deploying both the frontend and backend, you need to update the `axios` base URL in the frontend to point to the backend's Heroku URL. You can do this by setting the `REACT_APP_API_URL` environment variable on the frontend Heroku app.

```bash
heroku config:set REACT_APP_API_URL=https://your-app-name-backend.herokuapp.com -a your-app-name-frontend
```

You will also need to update the `api.js` file to use this environment variable.

```javascript
// client/src/api.js
import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
});

// ...
```
