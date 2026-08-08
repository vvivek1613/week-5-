import { runEnglishAgent } from '../english/script.js';
import { runScienceAgent } from '../science/script.js';
import { runMathAgent } from '../math/script.js';
import { runHistoryAgent } from '../history/script.js';

const engineName = 'Orchestrator Spark LLM';

function cleanPrompt(message) {
  return message.trim().replace(/[?.!]$/g, '').toLowerCase();
}

function matchAny(prompt, phrases) {
  return phrases.some((phrase) => prompt.includes(phrase));
}

function capitalize(word) {
  return word.charAt(0).toUpperCase() + word.slice(1);
}

const agentGuidance = {
  english: {
    keywords: ['pronoun', 'grammar', 'sentence', 'paragraph', 'synonym', 'antonym', 'essay', 'story', 'word', 'meaning'],
    help: 'Focus on vocabulary, grammar, sentence structure, and writing clarity so the answer is easy to understand and useful for school practice.',
  },
  science: {
    keywords: ['breathe', 'oxygen', 'gravity', 'atom', 'energy', 'photosynthesis', 'electricity', 'matter', 'seasons', 'sky', 'science', 'planet', 'cell'],
    help: 'Explain the science idea with simple examples, real-world connections, and a clear definition of the key concept.',
  },
  math: {
    keywords: ['solve', 'equation', 'average', 'area', 'volume', 'percent', 'percentage', 'circle', 'triangle', 'x', '+', '-', '*', '/', '^', 'math', 'numbers'],
    help: 'Show the numeric steps, formulas, or calculation so the answer is reliable and easy to follow for problem solving.',
  },
  history: {
    keywords: ['history', 'colonize', 'colonized', 'empire', 'war', 'revolution', 'ancient', 'rome', 'year', 'when', 'who', 'tell me about'],
    help: 'Place the event or person in a historical context and explain why it mattered to people at the time and later.',
  },
};

const agentFunctions = {
  english: runEnglishAgent,
  science: runScienceAgent,
  math: runMathAgent,
  history: runHistoryAgent,
};

export function runOrchestrator(message, activeAgents = []) {
  const prompt = cleanPrompt(message);
  const recommended = Object.keys(agentGuidance).filter((agent) => matchAny(prompt, agentGuidance[agent].keywords));
  const selected = activeAgents.length ? activeAgents : recommended.length ? recommended : Object.keys(agentGuidance);
  const note = selected.length
    ? `I am helping the selected tutors work together by recommending: ${selected.map(capitalize).join(', ')}.`
    : `I am helping coordinate the topic agents so they answer the question clearly and together.`;

  const instructions = selected.reduce((map, agent) => {
    map[agent] = agentGuidance[agent]?.help || 'Answer with helpful detail and friendly explanations.';
    return map;
  }, {});

  return {
    engineName,
    prompt,
    selected,
    note,
    instructions,
  };
}

export function buildAgentPrompt(agentKey, prompt) {
  const guidance = agentGuidance[agentKey]?.help || 'Answer clearly with a friendly tone.';
  return `${prompt}\n\nAs the ${capitalize(agentKey)} agent, use this guidance: ${guidance}`;
}

export function delegateTasks(message, activeAgents = []) {
  const orchestrator = runOrchestrator(message, activeAgents);
  const tasks = orchestrator.selected.map((agentKey) => {
    const agentPrompt = buildAgentPrompt(agentKey, message);
    const response = agentFunctions[agentKey]
      ? agentFunctions[agentKey](message)
      : `⚠️ ${engineName} says: ${capitalize(agentKey)} agent is unavailable.`;
    return {
      agentKey,
      agentName: `${capitalize(agentKey)} Agent`,
      prompt: agentPrompt,
      response,
      instruction: orchestrator.instructions[agentKey],
    };
  });
  return { orchestrator, tasks };
}
