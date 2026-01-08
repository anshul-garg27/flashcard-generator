import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { parseYaml } from './utils/yamlParser.js';
import { parseMarkdown } from './utils/markdownParser.js';
import ThemeToggle from './components/ThemeToggle.jsx';
import FileUploader from './components/FileUploader.jsx';
import Card from './components/Card.jsx';
import LayoutSwitcher from './components/LayoutSwitcher.jsx';
import { Search, FileText, Code } from 'lucide-react';

// Example YAML data for demo
const exampleYaml = `title: "Opposite Ends (Two Pointers)"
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
category: "Two Pointers"`;

export default function App() {
  const [cards, setCards] = useState([]);
  const [inputText, setInputText] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [inputMode, setInputMode] = useState('yaml'); // 'yaml' or 'markdown'
  const [error, setError] = useState('');
  const [layout, setLayout] = useState('grid'); // 'grid', 'masonry', 'carousel'

  // Load example data on first render
  useEffect(() => {
    try {
      const exampleCards = parseYaml(exampleYaml);
      setCards(exampleCards);
    } catch (error) {
      console.error('Failed to load example:', error);
    }
  }, []);

  const handleFileUpload = (content, fileName) => {
    setError('');
    try {
      let parsedCards;
      
      if (fileName.toLowerCase().endsWith('.md') || fileName.toLowerCase().endsWith('.markdown')) {
        parsedCards = parseMarkdown(content);
        setInputMode('markdown');
      } else {
        parsedCards = parseYaml(content);
        setInputMode('yaml');
      }
      
      setCards(parsedCards);
      setInputText(content);
    } catch (error) {
      setError(`Failed to parse file: ${error.message}`);
    }
  };

  const handleTextInput = (text) => {
    setInputText(text);
    setError('');
    
    if (!text.trim()) {
      setCards([]);
      return;
    }

    try {
      let parsedCards;
      if (inputMode === 'markdown') {
        parsedCards = parseMarkdown(text);
      } else {
        parsedCards = parseYaml(text);
      }
      setCards(parsedCards);
    } catch (error) {
      setError(`Failed to parse ${inputMode}: ${error.message}`);
    }
  };

  const filteredCards = cards.filter(card =>
    card.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    card.usedFor.toLowerCase().includes(searchTerm.toLowerCase()) ||
    card.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-4xl font-bold mb-4">Flashcard Generator</h1>
      <p className="text-gray-400 mb-8">Testing if React is working...</p>
      
      {/* Simple test */}
      <div className="p-4 bg-gray-800 rounded-lg mb-8">
        <h2 className="text-white mb-2">Cards: {cards.length}</h2>
        <p className="text-gray-300">Input mode: {inputMode}</p>
        <p className="text-gray-300">Search term: {searchTerm}</p>
      </div>
      
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <motion.div 
          className="text-center mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <motion.h1 
            className="text-4xl font-bold mb-4 accent-gradient"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            Flashcard Generator
          </motion.h1>
          <motion.p 
            className="text-lg text-gray-400"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Create beautiful flashcards from YAML or Markdown
          </motion.p>
        </motion.div>

        {/* Input Section */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="flex justify-center mb-4">
            <div className="flex rounded-lg border border-gray-700 bg-gray-800">
              <button
                onClick={() => setInputMode('yaml')}
                className={`px-6 py-3 text-sm font-medium rounded-l-lg transition-all duration-200 ${
                  inputMode === 'yaml'
                    ? 'bg-orange-500 text-white'
                    : 'bg-transparent text-gray-300 hover:bg-gray-700'
                }`}
              >
                <FileText className="w-4 h-4 inline mr-2" />
                YAML
              </button>
              <button
                onClick={() => setInputMode('markdown')}
                className={`px-6 py-3 text-sm font-medium rounded-r-lg transition-all duration-200 ${
                  inputMode === 'markdown'
                    ? 'bg-orange-500 text-white'
                    : 'bg-transparent text-gray-300 hover:bg-gray-700'
                }`}
              >
                <Code className="w-4 h-4 inline mr-2" />
                Markdown
              </button>
            </div>
          </div>

          <FileUploader onFileUpload={handleFileUpload} onTextInput={handleTextInput} />

          {/* Text Input */}
          <div className="mt-6">
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Or paste your {inputMode.toUpperCase()} content:
            </label>
            <textarea
              value={inputText}
              onChange={(e) => handleTextInput(e.target.value)}
              placeholder={`Paste your ${inputMode.toUpperCase()} content here...`}
              className="w-full h-32 p-3 border border-gray-700 rounded-lg bg-gray-800 text-white placeholder-gray-500 focus:ring-2 focus:ring-orange-500 focus:border-transparent resize-none"
            />
          </div>

          {error && (
            <div className="mt-4 p-3 bg-red-900/20 border border-red-800 rounded-lg">
              <p className="text-sm text-red-400">{error}</p>
            </div>
          )}
        </motion.div>

        {/* Controls */}
        {cards.length > 0 && (
          <motion.div 
            className="mb-8 flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
          >
            {/* Search */}
            <div className="relative max-w-md w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search cards..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-700 rounded-lg bg-gray-800 text-white placeholder-gray-500 focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all duration-200"
              />
            </div>

            {/* Layout Switcher */}
            <LayoutSwitcher layout={layout} onLayoutChange={setLayout} />
          </motion.div>
        )}

        {/* Cards Grid */}
        <AnimatePresence mode="wait">
          {filteredCards.length > 0 ? (
            <motion.div
              key={layout}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className={
                layout === 'grid' 
                  ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                  : layout === 'masonry'
                  ? "masonry-grid"
                  : "carousel-container flex space-x-6 overflow-x-auto pb-4"
              }
            >
              {filteredCards.map((card, index) => (
                <motion.div
                  key={index}
                  className={layout === 'masonry' ? 'masonry-item' : layout === 'carousel' ? 'carousel-item w-80' : ''}
                >
                  <Card 
                    card={card} 
                    index={index} 
                  />
                </motion.div>
              ))}
            </motion.div>
          ) : cards.length > 0 ? (
            <motion.div 
              className="text-center py-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Search className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <p className="text-gray-500 dark:text-gray-400">
                No cards match your search term.
              </p>
            </motion.div>
          ) : inputText ? (
            <motion.div 
              className="text-center py-12"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <FileText className="mx-auto h-12 w-12 text-gray-400 mb-4" />
              <p className="text-gray-500 dark:text-gray-400">
                No valid cards found in the input.
              </p>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>
    </div>
  );
}
