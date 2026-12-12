# Library Management System

A responsive frontend project to manage a small library's book collection.

## Features
- Add books with title, author and unique Book ID
- View total, available and issued book counts
- Issue a book and mark it as returned
- Search by book title, author or Book ID
- Delete a book record
- Save book records in browser localStorage

## Project files
- `index.html` - page structure
- `style.css` - styling and responsive layout
- `script.js` - book management, search and localStorage
- `pom.xml` - Maven WAR packaging configuration

## Run in VS Code
1. Extract the ZIP file.
2. Open the project folder in VS Code.
3. Open `index.html` in a browser, or use the Live Server extension.

## Build WAR file
Run `mvn clean package` from the project directory. The WAR file will be created in `target`.

## Note
This is a frontend demonstration. Data is stored only in the current browser and is not connected to a server or database.
