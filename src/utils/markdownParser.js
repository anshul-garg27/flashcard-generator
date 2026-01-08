export function parseMarkdown(markdownText) {
  try {
    const lines = markdownText.split('\n');
    const cards = [];
    let currentCard = {};
    let inCodeBlock = false;
    let codeContent = [];
    let inProblemsList = false;
    let problemsList = [];

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i].trim();
      
      // Skip empty lines
      if (!line) continue;

      // Check for title (h1)
      if (line.startsWith('# ')) {
        if (currentCard.title) {
          // Save previous card
          if (currentCard.title) {
            currentCard.code = codeContent.join('\n');
            currentCard.problems = problemsList;
            cards.push({ ...currentCard });
          }
        }
        currentCard = { title: line.substring(2) };
        codeContent = [];
        problemsList = [];
        inProblemsList = false;
        continue;
      }

      // Check for used for section
      if (line.startsWith('**Used for:**') || line.startsWith('**Used For:**')) {
        currentCard.usedFor = line.replace(/\*\*Used for:\*\*/i, '').trim();
        continue;
      }

      // Check for code block start
      if (line.startsWith('```')) {
        if (!inCodeBlock) {
          inCodeBlock = true;
          codeContent = [];
        } else {
          inCodeBlock = false;
          currentCard.code = codeContent.join('\n');
        }
        continue;
      }

      // Collect code content
      if (inCodeBlock) {
        codeContent.push(line);
        continue;
      }

      // Check for problems section
      if (line.toLowerCase().includes('problems:') || line.toLowerCase().includes('examples:')) {
        inProblemsList = true;
        continue;
      }

      // Collect problems
      if (inProblemsList && line.startsWith('* ')) {
        problemsList.push(line.substring(2).trim());
        continue;
      }

      // If we hit another heading or section, stop collecting problems
      if (inProblemsList && (line.startsWith('**') || line.startsWith('#'))) {
        inProblemsList = false;
      }
    }

    // Add the last card
    if (currentCard.title) {
      currentCard.code = codeContent.join('\n');
      currentCard.problems = problemsList;
      cards.push({ ...currentCard });
    }

    return cards.map(card => normalizeCard(card));
  } catch (error) {
    throw new Error(`Failed to parse Markdown: ${error.message}`);
  }
}

function normalizeCard(card) {
  return {
    title: card.title || 'Untitled',
    usedFor: card.usedFor || '',
    code: card.code || '',
    problems: Array.isArray(card.problems) ? card.problems : [],
    icon: card.icon || '💡',
    category: card.category || 'General',
    ...card
  };
}
