# Simple Calculator Web App

A simple, interactive calculator application built with HTML, CSS, and JavaScript.

## Features

- **User Interface**: Clean and intuitive design with a gradient background
- **Operations**: Supports addition (+), subtraction (−), multiplication (×), and division (÷)
- **Input Validation**: 
  - Checks for empty inputs
  - Validates that inputs are numeric
  - Prevents division by zero
- **Error Handling**: Displays clear error messages for invalid operations
- **Responsive Design**: Works on desktop and mobile devices

## Folder Structure

```
simple-calculator/
├── src/
│   ├── css/
│   │   └── styles.css       # Styling for the calculator
│   └── js/
│       └── script.js        # Calculator functionality
├── index.html               # Main HTML file
└── README.md               # Project documentation
```

## How to Use

1. Open `index.html` in a web browser
2. Enter two numbers in the input fields
3. Click on one of the operation buttons (+, −, ×, ÷)
4. The result will be displayed in the result section
5. If there's an error (empty field, invalid input, or division by zero), an error message will appear

## Technical Details

- **HTML**: Semantic structure with proper form elements
- **CSS**: Modern styling with gradient backgrounds and smooth transitions
- **JavaScript**: DOM manipulation with event listeners for real-time calculations

## Error Messages

- "Please enter both numbers" - One or both input fields are empty
- "Invalid input: Please enter valid numbers" - Non-numeric values entered
- "Cannot divide by zero" - Attempting to divide by zero

## Browser Compatibility

Works on all modern browsers (Chrome, Firefox, Safari, Edge)

## Deployment

This project can be easily deployed on GitHub Pages. See the task submission guidelines for deployment instructions.
