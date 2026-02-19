# Notes Server

A simple Node.js server to manage notes stored in notes.txt.

## Installation

npm install

## Running

npm start

## Routes

- GET /addnote?note=YourNoteHere : Adds a note
- GET /notes : Lists all notes
- GET /clear : Clears all notes

To test, use a browser or curl.

For example:

curl "http://localhost:3000/addnote?note=Hello"

curl http://localhost:3000/notes

curl http://localhost:3000/clear