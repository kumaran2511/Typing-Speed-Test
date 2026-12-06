Typing Speed Test

A typing speed test with Words and Code modes, built with plain HTML, CSS and JavaScript (no frameworks or libraries).

Live demo: https://kumaran2511.github.io/typing-speed-test

Features
Two modes: Words (common English words) and Code (real syntax like const, SELECT, console.log())
Choose a 15, 30 or 60 second timer
Timer starts on your first keystroke
Every letter turns green (correct) or red (wrong) as you type
Live WPM and accuracy while you type
Result screen with WPM, accuracy, mistakes and your best score
Best score is saved per mode and time using localStorage
Press Esc to restart at any time
Responsive layout with automatic light and dark mode
Keyboard accessible, with visible focus styles
Tech used
File	Role
index.html	Page structure: controls, live stats, typing area, result card
style.css	Styling with CSS variables, Flexbox and a dark mode
script.js	All the logic: text generation, input handling, timer, scoring
How to run
Download or clone this repo
Open index.html in any browser
How it works
A list of random words is joined into one target string. Each letter is drawn as its own <span> so it can be colored individually.
A hidden <input> captures what the user types.
On every keystroke, the typed text is compared with the target text. Letters are colored green or red, and the current letter gets a caret.
The timer starts on the first keystroke and updates the stats every 200 ms.
When time runs out, the result screen shows the final score and saves the best score in localStorage.
Scoring
WPM = (correct characters ÷ 5) ÷ minutes elapsed. One "word" is counted as 5 characters, which is the standard for typing tests.
Accuracy = (total keystrokes − mistakes) ÷ total keystrokes. A mistake still counts even if it is corrected with Backspace.
Concepts practiced
DOM selection and manipulation (getElementById, createElement, appendChild)
Handling keyboard input with the input event
Timers with setInterval and clearInterval
A simple state machine (idle, running, done)
localStorage for saving data in the browser
Safe rendering with textContent
CSS variables, Flexbox, media queries and prefers-color-scheme
Future improvements
Longer passages and a difficulty setting
A chart of past results
Sound effects and a custom word list
Rebuild it in React
Author

Kumaran M LinkedIn | kumaranm252004@gmail.com
