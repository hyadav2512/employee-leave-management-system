# Getting Started with Create React App

## Deploying to Vercel

Deploy the frontend and backend as two Vercel projects from this repository.

### Backend project

1. Import the repository into Vercel.
2. Set **Root Directory** to `server`.
3. Leave the framework as **Other** and deploy.
4. Add these environment variables:
	- `JWT_SECRET`: a long random production secret
	- `FRONTEND_URL`: the exact frontend origin, such as `https://your-frontend.vercel.app` (no path)

The backend exposes its Express app through `server/api/index.js`. Its `server/vercel.json` rewrite forwards nested API requests such as `/api/auth/login` to that function. The deployed API URL will be similar to `https://your-api.vercel.app`.

### Frontend project

1. Import the same repository as a second Vercel project.
2. Keep **Root Directory** at the repository root.
3. Use the Create React App build settings:
	- Build command: `npm run build`
	- Output directory: `build`
4. Add `REACT_APP_API_URL` with the backend URL and `/api`, for example:
	`https://your-api.vercel.app/api`
5. Deploy.

The root `vercel.json` keeps React Router routes working after refresh.

Use the frontend's stable production domain when opening the app. Preview deployments protected by Vercel Authentication redirect static assets such as `manifest.json` to Vercel's sign-in page; either use an unprotected deployment or disable Deployment Protection for the preview. If testing from a preview URL, set the backend's `FRONTEND_URL` to that exact origin and redeploy the backend.

### Important storage note

The current backend uses in-memory demo data. It works for a demo deployment, but Vercel serverless instances are not persistent storage. For production, move users and leave requests to a database such as MongoDB and store profile images in object storage.

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
