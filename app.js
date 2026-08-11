import { runEnglishAgent } from './english/script.js';
import { runScienceAgent } from './science/script.js';
import { runMathAgent } from './math/script.js';
import { runHistoryAgent } from './history/script.js';
import { delegateTasks } from './orchestrator/script.js';

const agentOrder = [
  { key: 'english', name: 'English Agent', fn: runEnglishAgent, cardClass: 'english-card' },
  { key: 'science', name: 'Science Agent', fn: runScienceAgent, cardClass: 'science-card' },
  { key: 'math', name: 'Math Agent', fn: runMathAgent, cardClass: 'math-card' },
  { key: 'history', name: 'History Agent', fn: runHistoryAgent, cardClass: 'history-card' },
];

const userQuestion = document.getElementById('userQuestion');
const outputArea = document.getElementById('outputArea');
const traceArea = document.getElementById('traceArea');
const sendButton = document.getElementById('sendButton');
const calculatorToggle = document.getElementById('calculatorToggle');
const calculatorPanel = document.getElementById('calculatorPanel');
const closeCalculator = document.getElementById('closeCalculator');
const calcDisplay = document.getElementById('calcDisplay');
const calcButtons = document.querySelectorAll('.calc-button');

const agentButtons = document.querySelectorAll('.agent-toggle');

agentButtons.forEach((button) => {
  button.addEventListener('click', () => {
    button.classList.toggle('active');
  });
});

function getActiveAgents() {
  return agentOrder.filter((agent) => {
    const button = document.querySelector(`.agent-toggle[data-agent="${agent.key}"]`);
    return button?.classList.contains('active');
  });
}

function renderResponse(agentName, content, cardClass) {
  const card = document.createElement('div');
  card.className = `output-card ${cardClass}`;
  card.innerHTML = `<h2>${agentName}</h2><p>${content}</p>`;
  outputArea.appendChild(card);
}

function renderTrace(agentName, body) {
  const card = document.createElement('div');
  card.className = 'trace-card';
  const headers = `Content-Type: application/json\nAuthorization: Bearer sk-vibe-summer-2026`;
  const requestBody = JSON.stringify({
    model: 'class-chat-model',
    messages: [{ role: 'user', content: body }],
  }, null, 2);

  card.innerHTML = `
    <h2>${agentName} trace</h2>
    <pre>Headers:\n${headers}\n\nRequest Body:\n${requestBody}</pre>
  `;

  traceArea.appendChild(card);
}

function showStatus(message) {
  if (!outputArea.innerHTML) {
    const card = document.createElement('div');
    card.className = 'output-card';
    card.innerHTML = `<h2>Status</h2><p>${message}</p>`;
    outputArea.appendChild(card);
  }
  if (!traceArea.innerHTML) {
    traceArea.innerHTML = '';
  }
}

function handleAsk() {
  const prompt = userQuestion.value.trim();
  if (!prompt) {
    showStatus('Type a question first so the tutors have something to answer.');
    return;
  }

  const activeAgents = getActiveAgents();
  if (!activeAgents.length) {
    showStatus('Turn on at least one agent to receive an answer.');
    return;
  }

  outputArea.innerHTML = '';
  traceArea.innerHTML = '';

  const { orchestrator, tasks, combinedResponse } = delegateTasks(prompt, activeAgents.map((agent) => agent.key));

  // Render combined AI Assistant output first so the user sees a single coherent answer.
  if (combinedResponse) {
    renderResponse('AI Assistant', combinedResponse, 'orchestrator-card');
    renderTrace('AI Assistant', JSON.stringify({ prompt: orchestrator.prompt, selectedAgents: orchestrator.selected }, null, 2));
  }

  // Also render individual agent answers and traces below the synthesized assistant output.
  renderResponse('Orchestrator', `${orchestrator.note}\n\nGuidance:\n${Object.entries(orchestrator.instructions)
    .map(([agent, text]) => `${agent.charAt(0).toUpperCase() + agent.slice(1)}: ${text}`)
    .join('\n')}`, 'orchestrator-card');
  renderTrace('Orchestrator', JSON.stringify({ prompt: orchestrator.prompt, selectedAgents: orchestrator.selected, instructions: orchestrator.instructions }, null, 2));

  tasks.forEach((task) => {
    renderResponse(task.agentName, task.response, `${task.agentKey}-card`);
    renderTrace(task.agentName, task.prompt);
  });

  userQuestion.value = '';
  userQuestion.focus();
}

sendButton.addEventListener('click', handleAsk);
userQuestion.addEventListener('keydown', (event) => {
  if ((event.key === 'Enter' || event.key === 'NumpadEnter') && !event.shiftKey) {
    event.preventDefault();
    handleAsk();
  }
});
userQuestion.addEventListener('keypress', (event) => {
  if ((event.key === 'Enter' || event.key === 'NumpadEnter') && !event.shiftKey) {
    event.preventDefault();
    handleAsk();
  }
});

calculatorToggle.addEventListener('click', () => {
  calculatorPanel.classList.toggle('hidden');
  if (!calculatorPanel.classList.contains('hidden')) {
    calcDisplay.textContent = '0';
  }
});

closeCalculator.addEventListener('click', () => {
  calculatorPanel.classList.add('hidden');
});

const calcState = { expression: '' };

function updateCalcDisplay(value) {
  calcDisplay.textContent = value || '0';
}

function safeEvaluate(expression) {
  const clean = expression
    .replace(/[^0-9.+\-*/^()%eE\s]/g, '')
    .replace(/\^/g, '**');

  try {
    const result = Function(`"use strict"; return (${clean})`)();
    return Number.isFinite(result) ? result : 'Error';
  } catch (error) {
    return 'Error';
  }
}

calcButtons.forEach((button) => {
  const key = button.dataset.key;
  if (!key) return;
  button.addEventListener('click', () => {
    if (key === undefined) return;

    calcState.expression += key;
    updateCalcDisplay(calcState.expression);
  });
});

const clearButtonCalc = document.getElementById('calcClear');
const equalsButton = document.getElementById('calcEquals');

clearButtonCalc.addEventListener('click', () => {
  calcState.expression = '';
  updateCalcDisplay('0');
});

equalsButton.addEventListener('click', () => {
  if (!calcState.expression) return;
  const answer = safeEvaluate(calcState.expression);
  updateCalcDisplay(answer);
  calcState.expression = String(answer);
});

showStatus('Pick at least one topic and ask something fun.');
