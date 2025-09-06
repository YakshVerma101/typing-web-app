# SpeedType - Typing Speed Test

A modern, responsive typing speed test application built with HTML, CSS, and JavaScript. Similar to Monkeytype but with a unique design and layout.

## Features

### Core Functionality
- **Real-time typing speed measurement** - Calculate WPM (Words Per Minute) and CPM (Characters Per Minute)
- **Accuracy tracking** - Monitor correct vs incorrect characters
- **Multiple test durations** - 15s, 30s, 60s, and 2 minutes
- **Three difficulty levels**:
  - **Easy**: Simple, common words and short sentences
  - **Medium**: Complex sentences with varied vocabulary
  - **Hard**: Advanced vocabulary and complex sentence structures

### Visual Features
- **Modern glassmorphism design** with gradient backgrounds
- **Real-time visual feedback** for correct/incorrect words
- **Progress bar** showing test completion
- **Animated statistics** and smooth transitions
- **Responsive design** that works on all devices

### Statistics Tracked
- Words Per Minute (WPM)
- Characters Per Minute (CPM)
- Accuracy percentage
- Total keystrokes
- Correct characters
- Incorrect characters
- Words completed
- Time elapsed

### User Experience
- **Keyboard shortcuts**:
  - `Ctrl/Cmd + Enter`: Start test
  - `Escape`: Restart test
- **Visual feedback** for key presses
- **Smooth animations** and transitions
- **Loading animations** for text generation

## How to Use

1. **Open `index.html`** in your web browser
2. **Select test duration** (15s, 30s, 60s, or 2 minutes)
3. **Choose difficulty level** (Easy, Medium, or Hard)
4. **Click "Start Test"** or press `Ctrl/Cmd + Enter`
5. **Type the displayed text** as accurately and quickly as possible
6. **View your results** when the test completes
7. **Click "Try Again"** to start a new test

## File Structure

```
typing-speed-test/
├── index.html          # Main HTML structure
├── styles.css          # CSS styling and animations
├── script.js           # JavaScript functionality
└── README.md           # This documentation
```

## Technical Details

### Technologies Used
- **HTML5** - Semantic markup and structure
- **CSS3** - Modern styling with flexbox, grid, and animations
- **Vanilla JavaScript** - No external dependencies
- **Google Fonts** - Inter font family for modern typography
- **Font Awesome** - Icons for enhanced UI

### Browser Compatibility
- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

### Performance Features
- **Efficient text processing** with optimized algorithms
- **Smooth animations** using CSS transitions
- **Responsive design** with mobile-first approach
- **Fast loading** with minimal external dependencies

## Customization

### Adding New Text Samples
Edit the `textSamples` object in `script.js` to add your own text:

```javascript
this.textSamples = {
    easy: [
        "Your custom easy text here...",
        // Add more samples
    ],
    medium: [
        "Your custom medium text here...",
        // Add more samples
    ],
    hard: [
        "Your custom hard text here...",
        // Add more samples
    ]
};
```

### Styling Customization
- Modify colors in `styles.css` by changing the gradient values
- Adjust animations by modifying transition durations
- Customize the layout by editing the CSS grid and flexbox properties

### Adding New Features
The code is well-structured and modular, making it easy to add new features:
- New difficulty levels
- Additional statistics
- Different test modes
- Sound effects
- User accounts and leaderboards

## License

This project is open source and available under the MIT License.

## Contributing

Feel free to contribute to this project by:
- Adding new features
- Improving the design
- Fixing bugs
- Adding more text samples
- Optimizing performance

## Credits

- Design inspired by modern typing test applications
- Icons by Font Awesome
- Fonts by Google Fonts
- Built with ❤️ for typing enthusiasts
