const engineName = 'History Spark LLM';

function matchPhrase(prompt, phrases) {
  return phrases.some((phrase) => prompt.includes(phrase));
}

export function runHistoryAgent(message) {
  const prompt = message.trim().toLowerCase();

  if (matchPhrase(prompt, ['world war 1', 'ww1', 'first world war'])) {
    return `🏺 ${engineName} says: World War I began in 1914 and ended in 1918. It was a global conflict that brought new weapons, huge battles, and major changes to national borders, leaving a lasting impact on the modern world.`;
  }

  if (matchPhrase(prompt, ['world war 2', 'ww2', 'second world war'])) {
    return `🏺 ${engineName} says: World War II lasted from 1939 to 1945 and took place across Europe, Asia, and the Pacific. It involved many nations, reshaped global power, and led to important events like the creation of the United Nations.`;
  }

  if (matchPhrase(prompt, ['american revolution', 'u.s. revolution', 'war of independence'])) {
    return `🏺 ${engineName} says: The American Revolution was fought from 1775 to 1783. The thirteen colonies fought for independence from Britain, and the conflict inspired new ideas about democracy and personal rights.`;
  }

  if (matchPhrase(prompt, ['roman empire', 'ancient rome'])) {
    return `⏳ ${engineName} says: Ancient Rome began as a city and grew into a powerful empire. Rome shaped law, language, architecture, and government, and many modern ideas still come from its history.`;
  }

  if (matchPhrase(prompt, ['who was caesar', 'who was julius caesar'])) {
    return `🏛️ ${engineName} says: Julius Caesar was a Roman general, politician, and writer. He conquered lands, rebuilt Rome’s government, and his life changed the course of history as Rome moved from republic to empire.`;
  }

  if (matchPhrase(prompt, ['colonize', 'colonized', 'colonization', 'colonisers', 'colonizers', 'canada'])) {
    return `🏔️ ${engineName} says: Canada was colonized by French and British settlers beginning in the 1600s. The French built New France along the Saint Lawrence River, and later Britain took control after wars and treaties.`;
  }

  if (matchPhrase(prompt, ['who was', 'what year', 'when was', 'date of', 'tell me about', 'history of'])) {
    return `⏳ ${engineName} says: History is the story of people, events, and change over time. Ask me about a specific person, event, or era and I will explain the key facts, why it mattered, and how it shaped what came next.`;
  }

  if (matchPhrase(prompt, ['civilization', 'empire', 'revolution', 'king', 'queen', 'historical'])) {
    return `📜 ${engineName} says: History tells the story of leaders, civilizations, and important turning points. I can describe events, explain the causes, and show how those stories connect to the world we live in today.`;
  }

  return `📜 ${engineName} says: Curious about history? I can answer with rich details, clear timelines, and the reasons why events mattered, so you can understand the past better.`;
}
