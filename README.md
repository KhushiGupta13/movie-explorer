# 🎬 Movie Explorer App 🍿

An academic React project for browsing and exploring movies using the [TVMaze API](https://api.tvmaze.com/shows), featuring theme toggling, routing, and dynamic movie details.

## Project Overview

**Movie Explorer App** allows users to explore popular TV shows and movies, search for titles, and view detailed information.  
It demonstrates **React fundamentals**, **React Router DOM navigation**, **Context API for theme management**, and **data fetching using Axios**.

Users can:
- Browse all movies fetched from an external API.
- Search movies by title.
- Toggle between light and dark modes.
- View full movie details (language, genre, rating, and summary).

## Badges

![React](https://img.shields.io/badge/Frontend-React-blue)
![API](https://img.shields.io/badge/Data-TVMaze%20API-orange)
![Axios](https://img.shields.io/badge/Library-Axios-lightgrey)
![License](https://img.shields.io/badge/License-Academic-lightgreen)

## Features

### 🏠 Home Page
- Displays a welcome message and a theme toggle button (light/dark).
- Global theme handled via **React Context API**.

### 🎥 Movies Page
- Fetches movie data from the **TVMaze API** using **Axios**.
- Displays movies in a responsive grid view.
- Includes a **search bar** to filter movies by title.
- Shows loading and error messages using **conditional rendering**.

### 📄 Movie Details Page
- Displays selected movie information such as:
  - Title
  - Language
  - Rating
  - Genres
  - Summary
- Data dynamically fetched from the API via movie ID.

### 🌗 Theme Toggle (Global Context)
- Users can switch between **light** and **dark** themes.
- The theme is applied globally across all pages using **Context API**.

## Tech Stack

| Layer          | Technologies                                  |
|----------------|-----------------------------------------------|
| Frontend       | React.js, HTML, CSS, JS                       |
| API / Data     | [TVMaze API](https://api.tvmaze.com/shows)    |
| Data Fetching  | Axios                                         |
| Routing        | React Router DOM                              |
| State Mgmt     | React Hooks (useState, useEffect, useContext) |
| Global Theme   | Context API                                   |
| Version Control| Git & GitHub                                  |

## Setup Instructions

### 🚀 Getting Started

Follow these steps to set up and run the project locally.

#### **1️⃣ Clone the Repository**
```bash
git clone https://github.com/KhushiGupta13/movie-explorer.git
```

2️⃣ Navigate to the Project Folder
```bash
cd movie-explorer
```

3️⃣ Install Dependencies
```bash
npm install
```
4️⃣ Run the App
```bash
npm start
Open your browser and go to 👉 http://localhost:3000
```

### 📸 Screenshots
You can add your screenshots inside a screenshots/ folder and reference them below.

**Home Page**
![Home Page](screenshots/homepage.png)

**Movies Page**
![Movies Page](screenshots/moviesPage.png)

**Movie Details**
![Movie Details](screenshots/movieDetails.png)

**Dark Theme**
![Dark Theme](screenshots/darkTheme.png)


### 📚 Key Learning Outcomes
Understanding React project structure.

Using React Router DOM for navigation.

Managing global state with Context API.

Fetching API data with Axios and handling errors.

Implementing conditional rendering in React.

Structuring reusable components and props drilling.

### ⚠️ Notes
API data is fetched from TVMaze.

Internet connection is required for API fetching.

Theme preference resets on page reload (local storage not used in this version).

### ✍️ Author
* **Khushi Gupta** – IIT Guwahati

* Email: khushigupta2590@gmail.com

* GitHub: https://github.com/KhushiGupta13

### 📄 License
This project is created for academic and learning purposes as part of coursework.