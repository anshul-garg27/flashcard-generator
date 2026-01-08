# 🎨 Simple Dark Flashcard Generator

A **clean, modern web application** for creating beautiful flashcards from YAML or Markdown content. Built with React, Tailwind CSS, and Framer Motion.

## ✨ Features

- 🎨 **Simple Dark Design**: Clean dark theme with orange/yellow accents
- 📐 **Multiple Layouts**: Grid, Masonry, and Carousel views
- 📝 **Multiple Input Formats**: Support for YAML and Markdown
- 🎯 **Drag & Drop**: Easy file upload with drag and drop support
- 🔍 **Search & Filter**: Find cards quickly with real-time search
- 📱 **Responsive**: Works perfectly on desktop, tablet, and mobile
- 💾 **Export Options**: Export individual cards as PNG or PDF
- 📋 **Copy Code**: One-click code copying with syntax highlighting
- 🌙 **Dark Theme**: Beautiful dark interface with orange highlights
- 🔗 **LeetCode Integration**: Automatic links to LeetCode problems
- ✨ **Smooth Animations**: Subtle hover effects and transitions

## Quick Start

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser** and navigate to `http://localhost:5173`

## Input Formats

### YAML Format

```yaml
title: "Opposite Ends (Two Pointers)"
used_for: "Sorted arrays, finding pairs/sums, checking palindromes."
code: |
  int left = 0, right = arr.length - 1;
  while (left < right) {
      int sum = arr[left] + arr[right];
      if (sum == target) return new int[]{left, right};
      else if (sum < target) left++;
      else right--;
  }
problems:
  - "LC 167. Two Sum II"
  - "LC 125. Valid Palindrome"
  - "LC 344. Reverse String"
icon: "🎯"
category: "Two Pointers"
```

### Markdown Format

```markdown
# Opposite Ends (Two Pointers)

**Used for:** Sorted arrays, finding pairs/sums, checking palindromes.

```java
int left = 0, right = arr.length - 1;
while (left < right) {
    int sum = arr[left] + arr[right];
    if (sum == target) return new int[]{left, right};
    else if (sum < target) left++;
    else right--;
}
```

**Problems:**
* LC 167. Two Sum II
* LC 125. Valid Palindrome
* LC 344. Reverse String
```

## Usage

1. **Upload a file**: Drag and drop a YAML or Markdown file onto the upload area
2. **Paste content**: Switch between YAML and Markdown modes and paste your content
3. **Search cards**: Use the search bar to filter cards by title, description, or category
4. **Export cards**: Hover over any card and click the export buttons to save as PNG or PDF
5. **Copy code**: Click the copy button on any code block to copy the code to clipboard
6. **Toggle theme**: Click the sun/moon icon in the top-right to switch between light and dark modes

## File Structure

```
flashcard-generator/
├── src/
│   ├── components/
│   │   ├── Card.jsx              # Simple dark card component
│   │   ├── CodeBlock.jsx          # Syntax-highlighted code blocks
│   │   ├── FileUploader.jsx       # File upload with drag & drop
│   │   ├── ThemeToggle.jsx        # Dark/light mode toggle
│   │   └── LayoutSwitcher.jsx     # Grid/Masonry/Carousel view toggle
│   ├── utils/
│   │   ├── yamlParser.js          # YAML parsing utilities
│   │   └── markdownParser.js      # Markdown parsing utilities
│   ├── App.jsx                    # Main application component
│   ├── index.css                  # Global styles
│   └── main.jsx                   # Application entry point
├── examples/                      # Example YAML and Markdown files
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## Technologies Used

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Smooth animations and transitions
- **js-yaml** - YAML parsing
- **react-markdown** - Markdown parsing
- **react-syntax-highlighter** - Code syntax highlighting
- **html-to-image** - PNG export functionality
- **jspdf** - PDF export functionality
- **lucide-react** - Beautiful icons

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Adding New Features

1. **New card fields**: Update the `normalizeCard` function in both parser utilities
2. **New export formats**: Add export functions to the `Card` component
3. **New themes**: Modify the CSS variables in `index.css`
4. **New input formats**: Create new parser utilities and update the main App component

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

MIT License - feel free to use this project for your own needs!

## Support

If you encounter any issues or have questions, please open an issue on GitHub.
