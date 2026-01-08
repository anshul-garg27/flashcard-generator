import yaml from 'js-yaml';

export function parseYaml(yamlText) {
  try {
    const parsed = yaml.load(yamlText);
    
    // Handle single card or array of cards
    if (Array.isArray(parsed)) {
      return parsed.map(card => normalizeCard(card));
    } else {
      return [normalizeCard(parsed)];
    }
  } catch (error) {
    throw new Error(`Failed to parse YAML: ${error.message}`);
  }
}

function normalizeCard(card) {
  return {
    title: card.title || card.name || 'Untitled',
    usedFor: card.used_for || card.usedFor || card.description || '',
    code: card.code || '',
    problems: Array.isArray(card.problems) ? card.problems : [],
    icon: card.icon || '💡',
    category: card.category || card.type || 'General',
    ...card
  };
}
