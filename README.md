# Just Read Chrome Extension

**Just Read** is a lightweight Chrome extension that provides a clean, distraction-free reading experience on any webpage. It allows you to adjust font size, font style, and toggle night mode for a personalized reading environment.

---

## Features

- Extracts the main readable content from web pages.
- Adjustable font size (12–36px).
- Multiple font style options: Georgia, Arial, Times New Roman, Verdana.
- Night mode for reading in dark environments.
- Smooth fade-in animation for better readability.
- Fully on-demand injection—does not load scripts on pages automatically.
- No icons required.

---

## Installation

1. Download or clone this repository to your local machine.
2. Open Chrome and go to `chrome://extensions/`.
3. Enable **Developer mode** (top right).
4. Click **Load unpacked** and select the folder containing the extension.
5. The extension will appear in your toolbar with a popup.

---

## Usage

1. Click the **Just Read** extension icon in your Chrome toolbar.
2. Adjust the font size, font style, and toggle night mode as desired.
3. Click **Clean Page**.
4. The current webpage will be cleaned and displayed in a distraction-free reading format.

---

## Folder Structure

```
just-read-extension/
│
├─ manifest.json # Chrome extension manifest (MV3)
├─ popup.html # Popup UI
├─ popup.js # Script to inject reading mode into the active tab
└─ styles.css # Popup styling

```

---

## Notes

- The extension works on most websites, including blogs, news, and documentation pages.
- Text is extracted using the largest visible container or `<article>` tag.
- All site styling, scripts, and unnecessary elements are removed to maximize readability.
- Night mode changes the background to dark and text to light for comfortable reading.

---

## Future Improvements

- Preserve images and links while cleaning the page.
- Remember user preferences per website for persistent reading mode.
- Option to save content as PDF or Markdown for offline reading.