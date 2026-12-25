# JSON Formatter & Validator

A lightweight, zero-dependency web application for formatting, minifying, and validating JSON data directly in your browser.

## Features

- **Format / Prettify**: Indents valid JSON with 2-space indentation for readability.
- **Minify**: Strips unnecessary whitespace to produce compact JSON.
- **Validate**: Displays clear error messages when the input JSON is invalid.
- **Copy Output**: Copies the current editor contents to your clipboard with one click.
- **Responsive UI**: Clean, accessible interface that works on desktop and mobile devices.
- **100% Client-Side**: No backend or external dependencies—your data never leaves your browser.

## How to Use

1. Open `index.html` in any modern web browser (no build step or server required).
2. Paste or type raw JSON into the text area.
3. Click **Format / Prettify** to indent the JSON, **Minify** to compress it, or **Copy Output** to copy the result to your clipboard.
4. If the JSON is invalid, an error banner will display the syntax issue.

## Project Structure

```text
json-formatter/
├── index.html   # Main HTML structure
├── style.css    # Responsive styling
├── app.js       # JSON parsing, formatting, minifying, and clipboard logic
└── README.md    # Project documentation
```
