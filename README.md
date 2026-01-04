# GitHub User Finder :

A simple web application that allows users to search for GitHub profiles using the GitHub Users API.

## Description :

This project is a profile finder built with vanilla JavaScript. It fetches user data from GitHub's public API and displays the user's avatar and name. It includes error handling for invalid usernames or empty inputs and features a clean, dark-themed user interface.

## Features :

- **User Search**: instant lookup of GitHub users by username.
- **API Integration**: Fetches real-time data using the GitHub REST API.
- **Dynamic UI**: Updates the DOM to show user details without page reloads.
- **Error Handling**: Displays friendly messages when a user is not found or if the input is empty.

## Technologies Used :

- **HTML5**: For the application structure.
- **CSS3**: For styling.
- **JavaScript (ES6+)**: Handles API requests using `async/await` and `fetch`.

## Project Structure :

- `index.html`: Main entry point and layout.
- `script.js`: Contains logic for fetching data and manipulating the DOM.
- `style.css`: Styles for the background, image, and typography.
