const engineName = 'English Spark LLM';

function cleanPrompt(message) {
  return message.trim().replace(/[?.!]$/g, '').toLowerCase();
}

function matchPhrase(prompt, phrases) {
  return phrases.some((phrase) => {
    const escaped = phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return new RegExp(`\\b${escaped}\\b`, 'i').test(prompt);
  });
}

export function runEnglishAgent(message) {
  const prompt = cleanPrompt(message);

  if (matchPhrase(prompt, ['pronoun', 'pronouns'])) {
    return `📚 ${engineName} says: Pronouns are words that replace nouns so sentences are smoother and less repetitive. Examples include "he", "she", "it", "they", and "we", and they help your writing flow more naturally.`;
  }

  if (matchPhrase(prompt, ['what is a noun', 'define noun', 'noun'])) {
    return `📝 ${engineName} says: A noun is a naming word for a person, place, thing, or idea. Examples include teacher, park, book, and happiness. Nouns are the building blocks of clear sentences, and understanding them helps you write stronger, more detailed paragraphs.`;
  }

  if (matchPhrase(prompt, ['what is a verb', 'define verb', 'verb'])) {
    return `📝 ${engineName} says: A verb is a word that shows action or a state of being, such as run, think, is, or feel. It is the heartbeat of a sentence because it tells what the subject does, experiences, or becomes, and verbs help your writing move forward clearly.`;
  }

  if (prompt.includes('pronoun') || prompt.includes('pronouns')) {
    return `📚 ${engineName} says: Pronouns are words that replace nouns so sentences are smoother and less repetitive. Examples include "he", "she", "it", "they", and "we", and they help your writing flow more naturally.`;
  }

  if (prompt.startsWith('synonym for') || prompt.startsWith('antonym for')) {
    const term = prompt.replace(/^synonym for |^antonym for /, '').trim();
    if (prompt.startsWith('synonym for')) {
      return `📚 ${engineName} says: A synonym for "${term}" is a word with a similar meaning. For example, a synonym for "happy" is "joyful". Using synonyms can make your writing richer and help you avoid repeating the same word.`;
    }
    return `📚 ${engineName} says: An antonym for "${term}" is a word with the opposite meaning. For example, an antonym for "hot" is "cold". Antonyms are useful when you want to show contrast or emphasize differences in a sentence.`;
  }

  if (matchPhrase(prompt, ['correct this sentence', 'fix this sentence', 'grammar check', 'edit this', 'rewrite this'])) {
    return `📝 ${engineName} says: I can improve clarity, grammar, and style. Send me your sentence and I will rewrite it with stronger structure, correct punctuation, and smoother wording so it reads naturally and clearly.`;
  }

  if (matchPhrase(prompt, ['difference between', 'compare', 'what is the difference'])) {
    return `📝 ${engineName} says: To compare words or ideas, look at how they are used, what they mean, and how they affect tone or meaning. I can explain these differences with examples and show you when to choose each option.`;
  }

  if (prompt.includes('paragraph') || prompt.includes('essay') || prompt.includes('story')) {
    return `📖 ${engineName} says: A strong paragraph begins with a clear main idea, adds supporting details, and ends with a sentence that ties it all together. I can help you choose the right words, organize your thoughts, and make your writing flow smoothly.`;
  }

  if (matchPhrase(prompt, ['what is', 'who is', 'define', 'explain', 'meaning of'])) {
    return `📚 ${engineName} says: English is about using words clearly and creatively. Ask me to define a word, explain a grammar rule, improve your sentence, or help you write better, and I will give you a detailed answer with helpful examples.`;
  }

  return `✨ ${engineName} says: English is a rich world of vocabulary, grammar, and storytelling. I can guide you through meaning, spelling, sentence structure, and writing style with friendly examples and step-by-step advice.`;
}
