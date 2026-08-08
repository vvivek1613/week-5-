const engineName = 'Math Spark LLM';

function extractNumbers(prompt) {
  return prompt.match(/-?\d+(?:\.\d+)?/g)?.map(Number) || [];
}

function parsePercentPhrase(message) {
  const lower = message.toLowerCase();
  const percentMatch = lower.match(/(\d+(?:\.\d+)?)\s*%\s*of\s*(\d+(?:\.\d+)?)/);
  if (percentMatch) {
    const value = Number(percentMatch[1]);
    const total = Number(percentMatch[2]);
    return { value, total };
  }
  const wordMatch = lower.match(/(\d+(?:\.\d+)?)\s*(?:percent|percentage)\s*of\s*(\d+(?:\.\d+)?)/);
  if (wordMatch) {
    const value = Number(wordMatch[1]);
    const total = Number(wordMatch[2]);
    return { value, total };
  }
  return null;
}

function solveLinearEquation(message) {
  const lower = message.toLowerCase();
  const equationMatch = lower.match(/([0-9x+\-*/^().\s]+=[0-9x+\-*/^().\s]+)/);
  if (!equationMatch) {
    return null;
  }

  const equation = equationMatch[1].replace(/\s+/g, '');
  if (!equation.includes('=') || !equation.includes('x')) {
    return null;
  }

  const [left, right] = equation.split('=');
  if (!left || !right) return null;

  function parseSide(side) {
    let coeff = 0;
    let constant = 0;
    const terms = side.replace(/-/g, '+-').split('+').filter(Boolean);
    for (const term of terms) {
      if (!term) continue;
      if (term.includes('x')) {
        const coef = term.replace('x', '') || '1';
        if (coef === '+' || coef === '-') {
          coeff += Number(`${coef}1`);
        } else {
          coeff += Number(coef);
        }
      } else {
        constant += Number(term);
      }
    }
    return { coeff, constant };
  }

  const leftSide = parseSide(left);
  const rightSide = parseSide(right);
  const a = leftSide.coeff - rightSide.coeff;
  const b = rightSide.constant - leftSide.constant;

  if (!Number.isFinite(a) || a === 0) {
    return null;
  }

  const xValue = b / a;
  if (Number.isFinite(xValue)) {
    return `🧠 ${engineName} says: Solving the equation gives x = ${xValue}. Move constants to the right and divide by the coefficient of x to isolate it.`;
  }
  return null;
}

function safeMathAnswer(message) {
  const percentMatch = parsePercentPhrase(message);
  if (percentMatch) {
    const percentValue = (percentMatch.value / 100) * percentMatch.total;
    return `📈 ${engineName} says: ${percentMatch.value}% of ${percentMatch.total} is ${percentValue}. Percent means "out of 100," so multiply by 0.01 and then by the total.`;
  }

  const equationAnswer = solveLinearEquation(message);
  if (equationAnswer) {
    return equationAnswer;
  }
  if (/[x=]/i.test(message)) {
    return null;
  }

  const expression = message.replace(/[^0-9+\-*/^().\s]/g, '').replace(/\^/g, '**').trim();
  if (!expression) return null;
  if (!/[+\-*/^()]/.test(expression)) return null;

  try {
    const result = Function(`"use strict"; return (${expression})`)();
    if (Number.isFinite(result)) {
      return `🧠 ${engineName} says: The expression evaluates to ${result}. This means that the numbers and operations you entered combine exactly to this value.`;
    }
  } catch (err) {
    return null;
  }

  return null;
}

export function runMathAgent(message) {
  const prompt = message.trim().toLowerCase();
  const numericAnswer = safeMathAnswer(message);

  if (numericAnswer) {
    return numericAnswer;
  }

  const numbers = extractNumbers(prompt);
  if (prompt.includes('average of') && numbers.length) {
    const average = numbers.reduce((sum, n) => sum + n, 0) / numbers.length;
    return `📊 ${engineName} says: The average of ${numbers.join(', ')} is ${average}. To find it, add all the numbers together and divide by how many there are.`;
  }

  if (prompt.includes('percent') || prompt.includes('percentage')) {
    if (numbers.length >= 2) {
      const percent = (numbers[0] / numbers[1]) * 100;
      return `📈 ${engineName} says: ${numbers[0]} is ${percent}% of ${numbers[1]}. Percentages compare one value to another using 100 as the base.`;
    }
  }

  if (prompt.includes('area of a circle') || prompt.includes('circle area')) {
    if (numbers.length) {
      const radius = numbers[0];
      const answer = (Math.PI * radius * radius).toFixed(2);
      return `📐 ${engineName} says: The area of a circle with radius ${radius} is about ${answer}. The formula is π × radius², so you square the radius and multiply by π.`;
    }
    return `📐 ${engineName} says: The circle area formula is π × radius². Use it by squaring the radius and multiplying by π.`;
  }

  if (prompt.includes('solve') && prompt.includes('x')) {
    return `🔢 ${engineName} says: In algebra, solving for x means rewriting the equation so x stands alone on one side. Move other terms across the equals sign and simplify step by step.`;
  }

  if (prompt.includes('area') || prompt.includes('perimeter') || prompt.includes('volume')) {
    return `📐 ${engineName} says: Geometry uses formulas like area = base × height and perimeter = sum of all sides. Tell me the shape and I will give you the exact steps to solve it.`;
  }

  if (prompt.includes('algebra') || prompt.includes('equation')) {
    return `🔢 ${engineName} says: Algebra is about using symbols and numbers to solve problems. I can help you rearrange equations, simplify expressions, and understand each step clearly.`;
  }

  return `🚀 ${engineName} says: Math is a powerful tool for solving problems. Share a question with numbers, shapes, or equations and I will explain the idea with clear logic and useful examples.`;
}
