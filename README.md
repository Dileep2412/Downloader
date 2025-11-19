📥 Download Progress UI

A simple download progress bar UI built using HTML, CSS, and JavaScript.
When the user clicks the Download button, the progress bar smoothly increases from 0% to 100%.

🚀 Features

Smooth animated progress from 0% → 100%

Clean and modern UI card

Responsive centered layout

Progress bar with animation

Download button with click effect

📂 Project Structure
/
├── index.html
├── task17.css
└── task17.js

🖼️ Preview

A centered card with:

A message: "Click on the button below to download song.mp3"

A grey outer bar

A green inner progress bar

A large percentage label

A download button

🧠 How It Works

Clicking the Download button starts a setInterval() timer.

The timer increases the value of grow by 1 every 100ms.

The percent text (h2) and the width of the .inner bar update at the same time.

When the progress reaches 100%, interval stops automatically.
