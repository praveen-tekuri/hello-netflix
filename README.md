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