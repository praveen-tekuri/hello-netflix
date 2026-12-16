# Netflix with GPT

## 1. Initial Setup
- npm create vite@latest hello-netflix -- --template react
- npm install
- npm install react-router-dom
- npm install -D sass-embedded

## 2. Features
- Login/Sign up
    - Sign In / Sign Up form
    - redirect to browse page
- Browse (After authentication)
    - Header
    - Main Movie 
        - Trailer in BG
        - Title & Description
        - Movie Suggestions
            - MovieLists & N
- NetflixGPT
    - SearchBar
    - Movie Suggestions
## 3. Sign In / Sign up form
- Reusing the form for sign up and sign in
- Used useRef for accessing the DOM elements (inputs)
- Used RegEx for validations

### 3.1 firebase` for authentication 
- Setup Firebase 
    - Add Firebase to your app
    - Select Web
    - Register app With repo name and adjust hosting url;
    - Add firebase SDK ⤵
    - `npm install firebase`
    - Configure application to connect firebase
        - create firebase.js & add the configuration provided in the steps;

- Deploy App to Production
    - `npx --package=firebase-tools firebase login`
    - To initialize your Firebase project:
        - `npx --package=firebase-tools firebase init`
    - To deploy your app:
        - `npx --package=firebase-tools firebase deploy`

    - Select these options in terminal;
        - Hosting: Set up deployments for static web apps
        - Use an existing project
        - Choose project
        - What do you want to use as your public directory? dist (for vite)
        - Configure as a single-page app (rewrite all urls to /index.html)? No
        - Set up automatic builds and deploys with GitHub? No
        - Would you like to install agent skills for Firebase? (Y/n) No
    - To Deploy the app;
        - `npm run build `
        - `npx --package=firebase-tools firebase deploy`
        - It will give the Hosting url to check the application, you can map your own domain.

### 3.2 Create Authentication & Sign Up User account
- Create authentication by visiting the authentication link in firebase
- Select type (email/password) and enable it
- Search Authentication in firebase => web => Manage users
    - Create a password-based account
    - Sign in a user with an email address and password
### 3.3 Update store with user info
- npm install @reduxjs/toolkit react-redux
- Created redux store with userSlice
- After login, logout update the store
- Instead of dispatching actions in multiple places, firebase gives utility i.e `onAuthStateChanged`
    - Whenever user signout, signin, creating an user etc, i.e every time authState changes, this API will be called automatically, and you want to do something after this like updating the store etc, this API can be used. Call this API in root level only once after the component rendered.
### 3.4 Logout handling
- Logout button in header, on click, call firebase signOut API

### 3.5 Get User profile | display name
- After user sign up, update the profile with display name using `updateProfile` API from firebase/auth
- After user sign in, get the display name from `user.displayName` and update the store with this info, so that it can be used in other components like header etc.
- use auth.currentUser to get the updated user info after login, and update the store with this info. 

### 3.6 Fixes
- FIX 1: if the user is not logged in and tries to access the browse page, it should redirect to login page. If the user is already logged in and tries to access the login page, it should redirect to browse page. Move the logic to Header component as it is available in all pages. and unsubscribe the onAuthStateChanged listener when the component unmounts to avoid memory leaks.
- FIX 2: Always add hardcoded values to the constant file 

## 4. TMDB API
- Use it for free
- Login with an account
- Edit Profile => API => (Create if not yet done) Find API key & API read access token.
- https://developer.themoviedb.org/reference/getting-started
- In react app (dev), in the console everything happens twice because of `strict mode`
### 4.1 Fetching data from TMDB API
- Fetch the data from TMDB API using fetch API and store it in the state.
- Display Banner video, title, description, and controls.
### 4.2 Fetching Top rated & popular movies
- Fetch the data from TMDB API using fetch API and store it in the state.
- Display the movies in a grid format using MovieCard component.
### 4.2 Refactoring the code
- Create custom hooks for API calls
- Add hardcoded values to the constant file
- Update the folder structure
- Refactor the code changes
