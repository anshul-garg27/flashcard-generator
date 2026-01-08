import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Download, ExternalLink, Code, BookOpen, Instagram } from 'lucide-react';
import { toPng } from 'html-to-image';
import jsPDF from 'jspdf';
import CodeBlock from './CodeBlock.jsx';

const categoryIcons = {
  'Two Pointers': '🎯',
  'Binary Search': '🔍',
  'Sliding Window': '🪟',
  'Dynamic Programming': '⚡',
  'Graph': '🕸️',
  'Tree': '🌳',
  'Array': '📊',
  'String': '📝',
  'Math': '🧮',
  'General': '💡'
};

export default function Card({ card, index }) {
  const cardRef = useRef(null);
  const [exporting, setExporting] = useState(false);

  const exportAsPNG = async () => {
    if (!cardRef.current) return;
    
    setExporting(true);
    try {
      // Temporarily hide export buttons
      const exportButtons = cardRef.current.querySelector('.export-button');
      const originalDisplay = exportButtons ? exportButtons.style.display : '';
      if (exportButtons) {
        exportButtons.style.display = 'none';
      }
      
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        backgroundColor: '#111827',
        width: 800,
        height: 1000,
        style: {
          transform: 'scale(1.2)',
          transformOrigin: 'center',
          padding: '20px',
        },
        filter: (node) => {
          // Exclude export buttons from the export
          return !node.classList?.contains('export-button');
        }
      });
      
      // Restore export buttons
      if (exportButtons) {
        exportButtons.style.display = originalDisplay;
      }
      
      const link = document.createElement('a');
      link.download = `${card.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.png`;
      link.href = dataUrl;
      link.click();
    } catch (error) {
      console.error('Failed to export as PNG:', error);
    } finally {
      setExporting(false);
    }
  };

  const exportForInstagram = async () => {
    if (!cardRef.current) return;
    
    setExporting(true);
    try {
      console.log('Starting Instagram export...');
      console.log('Card element exists:', !!cardRef.current);
      console.log('Card dimensions:', cardRef.current?.offsetWidth, 'x', cardRef.current?.offsetHeight);
      
      // Temporarily hide export buttons
      const exportButtons = cardRef.current.querySelector('.export-button');
      const originalDisplay = exportButtons ? exportButtons.style.display : '';
      if (exportButtons) {
        exportButtons.style.display = 'none';
      }
      
      // Simple direct export with better settings
      let dataUrl;
      try {
        dataUrl = await toPng(cardRef.current, {
          cacheBust: true,
          backgroundColor: '#111827',
          width: 1080,
          height: 1350,
          style: {
            transform: 'scale(1.5)',
            transformOrigin: 'top left',
            padding: '40px',
            fontSize: '18px',
            lineHeight: '1.6',
          },
          filter: (node) => {
            // Exclude export buttons and other UI elements
            return !node.classList?.contains('export-button');
          }
        });
      } catch (error) {
        console.log('Primary export failed, trying fallback...');
        // Fallback: simpler export without scaling
        dataUrl = await toPng(cardRef.current, {
          cacheBust: true,
          backgroundColor: '#111827',
          width: 800,
          height: 1000,
          filter: (node) => {
            return !node.classList?.contains('export-button');
          }
        });
      }
      
      // Restore export buttons
      if (exportButtons) {
        exportButtons.style.display = originalDisplay;
      }
      
      const link = document.createElement('a');
      link.download = `${card.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_instagram.png`;
      link.href = dataUrl;
      link.click();
      
      console.log('Instagram export completed');
    } catch (error) {
      console.error('Failed to export for Instagram:', error);
    } finally {
      setExporting(false);
    }
  };

  const testExport = async () => {
    if (!cardRef.current) return;
    
    setExporting(true);
    try {
      console.log('Testing simple export...');
      
      // Create a simple test div
      const testDiv = document.createElement('div');
      testDiv.style.cssText = `
        position: fixed;
        top: -9999px;
        left: -9999px;
        width: 400px;
        height: 300px;
        background: #111827;
        color: white;
        padding: 20px;
        font-family: Arial, sans-serif;
        font-size: 16px;
        border: 2px solid #374151;
        border-radius: 12px;
        z-index: -1;
      `;
      testDiv.innerHTML = `
        <h2 style="color: #f97316; margin-bottom: 10px;">${card.title}</h2>
        <p style="color: #9ca3af; margin-bottom: 10px;">${card.usedFor || 'No description'}</p>
        <div style="background: #374151; padding: 10px; border-radius: 6px; font-family: monospace; font-size: 14px;">
          ${card.code || 'No code provided'}
        </div>
      `;
      
      document.body.appendChild(testDiv);
      
      const dataUrl = await toPng(testDiv, {
        cacheBust: true,
        backgroundColor: '#111827',
        width: 400,
        height: 300,
      });
      
      document.body.removeChild(testDiv);
      
      const link = document.createElement('a');
      link.download = `test_${card.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.png`;
      link.href = dataUrl;
      link.click();
      
      console.log('Test export completed');
    } catch (error) {
      console.error('Test export failed:', error);
    } finally {
      setExporting(false);
    }
  };

  const exportAsPDF = async () => {
    if (!cardRef.current) return;
    
    setExporting(true);
    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        backgroundColor: document.documentElement.classList.contains('dark') ? '#1f2937' : '#ffffff',
      });
      
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });
      
      const imgWidth = 190;
      const pageHeight = 295;
      const imgHeight = (cardRef.current.offsetHeight * imgWidth) / cardRef.current.offsetWidth;
      let heightLeft = imgHeight;
      
      let position = 0;
      
      pdf.addImage(dataUrl, 'PNG', 10, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
      
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(dataUrl, 'PNG', 10, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
      
      pdf.save(`${card.title.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.pdf`);
    } catch (error) {
      console.error('Failed to export as PDF:', error);
    } finally {
      setExporting(false);
    }
  };

  const getLeetcodeUrl = (problem) => {
    const match = problem.match(/LC\s*(\d+)/i);
    if (match) {
      return `https://leetcode.com/problems/${problem.toLowerCase().replace(/[^a-z0-9]/g, '-')}`;
    }
    return null;
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.5,
        delay: index * 0.1,
        ease: "easeOut"
      }
    },
    hover: {
      y: -4,
      transition: {
        duration: 0.2,
        ease: "easeOut"
      }
    }
  };

  const categoryIcon = categoryIcons[card.category] || '💡';

  const getCategoryGradient = (category) => {
    const gradients = {
      'Two Pointers': 'linear-gradient(135deg, #ff6b6b 0%, #feca57 100%)',
      'Binary Search': 'linear-gradient(135deg, #48dbfb 0%, #0abde3 100%)',
      'Sliding Window': 'linear-gradient(135deg, #ff9ff3 0%, #f368e0 100%)',
      'Dynamic Programming': 'linear-gradient(135deg, #a55eea 0%, #8854d0 100%)',
      'Graph': 'linear-gradient(135deg, #26de81 0%, #20bf6b 100%)',
      'Tree': 'linear-gradient(135deg, #fd79a8 0%, #e84393 100%)',
      'Array': 'linear-gradient(135deg, #fdcb6e 0%, #e17055 100%)',
      'String': 'linear-gradient(135deg, #74b9ff 0%, #0984e3 100%)',
      'Math': 'linear-gradient(135deg, #a29bfe 0%, #6c5ce7 100%)',
      'General': 'linear-gradient(135deg, #00b894 0%, #00a085 100%)'
    };
    return gradients[category] || gradients['General'];
  };

  return (
    <motion.div
      ref={cardRef}
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      className="relative group rounded-3xl shadow-2xl p-8 max-w-md w-full transition-all duration-300 overflow-hidden"
      style={{
        minHeight: '600px',
        background: getCategoryGradient(card.category),
        color: 'white',
        width: '100%',
        maxWidth: '100%',
        position: 'relative',
      }}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: '20px 20px'
        }} />
      </div>
      
      {/* Category badge */}
      <div className="absolute top-6 right-6">
        <div className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm font-semibold">
          {card.category}
        </div>
      </div>
      
      <div className="relative z-10">
      {/* Export buttons */}
      <div className="absolute top-4 right-4 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10 export-button">
        <button
          onClick={exportAsPNG}
          disabled={exporting}
          className="p-2 rounded-lg bg-gray-800 border border-gray-600 hover:bg-gray-700 transition-colors duration-200"
          title="Export as PNG"
        >
          <Download className="w-4 h-4 text-orange-400" />
        </button>
        <button
          onClick={exportAsPDF}
          disabled={exporting}
          className="p-2 rounded-lg bg-gray-800 border border-gray-600 hover:bg-gray-700 transition-colors duration-200"
          title="Export as PDF"
        >
          <Download className="w-4 h-4 text-orange-400" />
        </button>
        <button
          onClick={exportForInstagram}
          disabled={exporting}
          className="p-2 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 border border-purple-400 hover:from-purple-600 hover:to-pink-600 transition-all duration-200"
          title="Export for Instagram"
        >
          <Instagram className="w-4 h-4 text-white" />
        </button>
        <button
          onClick={testExport}
          disabled={exporting}
          className="p-2 rounded-lg bg-blue-500 border border-blue-400 hover:bg-blue-600 transition-all duration-200"
          title="Test Export"
        >
          <Download className="w-4 h-4 text-white" />
        </button>
      </div>

      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center space-x-4 mb-4">
          <div className="text-4xl bg-white/20 backdrop-blur-sm p-4 rounded-2xl shadow-lg">
            {categoryIcon}
          </div>
          <div className="flex-1">
            <h2 className="text-3xl font-bold text-white mb-2 leading-tight drop-shadow-lg">
              {card.title}
            </h2>
          </div>
        </div>
        
        {/* Step number badge */}
        <div className="inline-flex items-center space-x-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
          <span className="text-sm font-semibold">📚 Algorithm Pattern</span>
        </div>
      </div>

      {/* Used For */}
      {card.usedFor && (
        <div className="mb-8">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center">
            <BookOpen className="w-6 h-6 mr-3 text-white" />
            💡 Used For:
          </h3>
          <div className="flex flex-wrap gap-2">
            {card.usedFor.split(',').map((use, index) => (
              <span 
                key={index}
                className="px-4 py-2 bg-white/20 backdrop-blur-sm rounded-full text-sm font-medium shadow-lg"
              >
                {use.trim()}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Code Block */}
      {card.code && (
        <div className="mb-8">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center">
            <Code className="w-6 h-6 mr-3 text-white" />
            💻 Code:
          </h3>
          <div className="relative">
            {/* Language label */}
            <div className="absolute top-0 right-0 bg-black/50 backdrop-blur-sm px-3 py-1 rounded-bl-lg text-xs font-mono text-white z-10">
              Java
            </div>
            {/* Code block with glow */}
            <div className="bg-black/40 backdrop-blur-sm rounded-xl border border-white/20 overflow-hidden shadow-2xl" style={{
              boxShadow: '0 0 30px rgba(255,255,255,0.1), inset 0 1px 0 rgba(255,255,255,0.1)'
            }}>
              <CodeBlock code={card.code} />
            </div>
          </div>
        </div>
      )}

      {/* Problems */}
      {card.problems && card.problems.length > 0 && (
        <div className="mb-8">
          <h3 className="text-xl font-bold text-white mb-4 flex items-center">
            📌 Practice Problems:
          </h3>
          <div className="space-y-3">
            {card.problems.map((problem, idx) => {
              const leetcodeUrl = getLeetcodeUrl(problem);
              return (
                <div key={idx} className="flex items-center space-x-3 bg-white/10 backdrop-blur-sm rounded-lg p-3 border border-white/20 hover:bg-white/20 transition-all duration-200">
                  <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center">
                    <span className="text-xs font-bold">✓</span>
                  </div>
                  {leetcodeUrl ? (
                    <a
                      href={leetcodeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 text-white font-medium hover:text-yellow-300 transition-colors"
                    >
                      {problem}
                    </a>
                  ) : (
                    <span className="flex-1 text-white font-medium">{problem}</span>
                  )}
                  {leetcodeUrl && (
                    <ExternalLink className="w-4 h-4 text-white/60" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}
      
      {/* Footer Branding */}
      <div className="absolute bottom-0 left-0 right-0 p-6 bg-black/20 backdrop-blur-sm border-t border-white/10">
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-2">
            <span className="font-semibold">@codingtips</span>
            <span className="text-white/60">•</span>
            <span className="text-white/60">#LeetCodeTips</span>
          </div>
          <div className="text-white/60">
            📚 Algorithm Cards
          </div>
        </div>
      </div>
      </div>
    </motion.div>
  );
}
