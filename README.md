# MediaSearch

MediaSearch is a modern media discovery web application built with React. It allows users to search for photos and videos, view media results, and save their favorite media to a personal collection.

The application integrates the Unsplash API for photo searching and the Pexels API for video searching. Redux Toolkit is used for global state management, while localStorage is used to persist saved media across browser refreshes.

---

## Table of Contents

- Overview
- Features
- Tech Stack
- Project Architecture
- Project Structure
- Application Workflow
- API Integration
- Redux State Management
- Search Functionality
- Collection System
- Local Storage
- Toast Notifications
- Routing
- Responsive Design
- Installation
- Environment Variables
- Running the Project
- Available Scripts
- Usage Guide
- Error Handling
- Troubleshooting
- Security
- Future Improvements
- Learning Outcomes
- Contributing
- License
- Author

---

## Overview

MediaSearch provides a simple and interactive interface for discovering online media.

Users can:

1. Enter a search query.
2. Select Photos or Videos.
3. Search the selected media type.
4. Browse the results.
5. Open media from the results.
6. Save media to their collection.
7. View saved media on the Collection page.
8. Remove media from their collection.

The project was developed to practice modern React development, API integration, Redux Toolkit, routing, responsive design, and browser storage.

---

## Features

### Media Search

Users can search for different types of media using a single search interface.

Examples:

- Nature
- Cars
- Mountains
- Technology
- Animals
- Travel
- Space

---

### Photo Search

The application uses the Unsplash API to search for photos.

Each photo result can contain:

- Photo preview
- Photo title or description
- Photo source
- Save option
- Open option

---

### Video Search

The application uses the Pexels API to search for videos.

Each video result can contain:

- Video preview
- Video thumbnail
- Creator name
- Video source
- Save option
- Open option

---

### Media Tabs

Users can switch between:

- Photos
- Videos

The active tab is stored in Redux.

---

### Collection

Users can save their favorite media to a personal collection.

Saved media can be viewed from the Collection page.

---

### Remove Collection Items

Users can remove individual media items from their collection.

The Redux state and localStorage are updated when an item is removed.

---

### Persistent Storage

The collection is stored in browser localStorage.

This means saved media remains available even after:

- Page refresh
- Browser restart
- Navigating between pages

---

### Toast Notifications

React Toastify is used to display user feedback.

Examples include:

- Added to Collection
- Removed from Collection
- Collection cleared

---

### Loading State

The application displays a loading indicator while API requests are being processed.

---

### Error Handling

API errors are handled and displayed to the user instead of leaving the application in a broken state.

---

### Responsive Design

The application is designed to work across different screen sizes.

It supports:

- Mobile
- Tablet
- Laptop
- Desktop

---

## Tech Stack

### Frontend

- React
- JavaScript
- Tailwind CSS
- React Router DOM

### State Management

- Redux Toolkit
- React Redux

### API and Networking

- Axios
- Unsplash API
- Pexels API

### Notifications

- React Toastify

### Development Tools

- Vite
- ESLint
- Git
- GitHub

---

## Project Architecture

The application follows a component-based React architecture.

The general flow is:

User
↓
SearchBar
↓
Redux Search State
↓
ResultGrid
↓
API Request
↓
Unsplash / Pexels
↓
Response Transformation
↓
Redux Results
↓
ResultCard
↓
Collection

The application separates different responsibilities into components, pages, API services, and Redux slices.

---

## Project Structure

```text
MediaSearch/
│
├── public/
│
├── src/
│   │
│   ├── api/
│   │   └── mediaApi.js
│   │
│   ├── components/
│   │   ├── CollectionCard.jsx
│   │   ├── Navbar.jsx
│   │   ├── ResultCard.jsx
│   │   ├── ResultGrid.jsx
│   │   ├── SearchBar.jsx
│   │   └── Tabs.jsx
│   │
│   ├── Pages/
│   │   ├── CollectionPage.jsx
│   │   └── HomePage.jsx
│   │
│   ├── redux/
│   │   ├── features/
│   │   │   ├── collectionSlice.js
│   │   │   └── searchSlice.js
│   │   │
│   │   └── store.js
│   │
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
│
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
├── README.md
└── vite.config.js