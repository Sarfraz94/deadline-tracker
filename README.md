# 📅 Deadline Tracker

A clean and responsive **JavaScript Deadline Tracker** that helps users manage tasks and monitor their deadlines with a live countdown.

The project was built to practice real-world JavaScript concepts such as **Date manipulation, DOM manipulation, events, arrays, date calculations, and `setInterval()`**.

## ✨ Features

* Add a new task with a deadline
* Display multiple deadlines
* Live countdown for each task
* Shows remaining:

  * Days
  * Hours
  * Minutes
  * Seconds
* Automatically marks tasks as expired
* Delete deadlines
* Automatic date formatting
* Responsive design for desktop and mobile
* Clean and simple user interface

## 🛠️ Technologies Used

* HTML5
* CSS3
* JavaScript (ES6+)
* DOM Manipulation
* JavaScript Date Object

## 📚 JavaScript Concepts Practiced

This project helped me practice:

* `new Date()`
* `Date.now()`
* `getTime()`
* `getDate()`
* `getMonth()`
* `getFullYear()`
* `toLocaleString()`
* `split()`
* Array methods
* `push()`
* `filter()`
* Template literals
* Destructuring
* `addEventListener()`
* `preventDefault()`
* `querySelector()`
* `querySelectorAll()`
* `createElement()`
* `innerHTML`
* `textContent`
* `dataset`
* `setInterval()`
* Date comparison
* Date difference calculation
* DOM event handling

## 🧠 How the Deadline Calculation Works

When a user selects a deadline such as:

```text
2026-08-29
```

the application treats **August 29 as the complete available day**.

Therefore, the actual expiry time becomes:

```text
August 30, 2026 — 12:00 AM
```

The application then calculates the difference between the current time and the expiry time.

```javascript
difference = expiryTime - currentTime
```

The remaining milliseconds are converted into:

```text
Milliseconds
      ↓
Days
      ↓
Hours
      ↓
Minutes
      ↓
Seconds
```

This allows the countdown to update in real time.

## 📁 Project Structure

```text
deadline-tracker/
│
├── index.html
├── style.css
├── script.js
└── README.md
```

## ⚙️ How to Run

1. Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

2. Open the project folder.

3. Open `index.html` in your browser.

Or use **VS Code Live Server** for development.

## 🎯 Future Improvements

Planned improvements for future versions:

* [ ] Save deadlines using `localStorage`
* [ ] Edit existing deadlines
* [ ] Mark tasks as completed
* [ ] Filter active and expired tasks
* [ ] Sort deadlines by nearest date
* [ ] Add deadline time selection
* [ ] Add task priority
* [ ] Add progress indicators
* [ ] Improve accessibility
* [ ] Add dark mode

## 💡 What I Learned

While building this project, I learned how to combine JavaScript Date functionality with DOM manipulation to create a practical web application.

Instead of only practicing individual Date methods, I used them together to solve a real-world problem: **tracking how much time remains before a task deadline expires.**

## 👨‍💻 Author

**Sarfraz Ali**

BS Computer Science | Frontend / JavaScript Developer

## ⭐ Support

If you found this project useful or helpful for learning JavaScript, consider giving the repository a ⭐.
