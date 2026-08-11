const engineName = 'Science Spark LLM';

function matchPhrase(prompt, phrases) {
  return phrases.some((phrase) => prompt.includes(phrase));
}

export function runScienceAgent(message) {
  const prompt = message.trim().toLowerCase();
  if (matchPhrase(prompt, ['why is the sky blue', 'why the sky is blue', 'sky blue', 'sky is blue'])) {
    return `🔬 ${engineName} says: The sky looks blue because sunlight moves through the atmosphere and interacts with tiny air molecules. Blue light scatters more than red light, so the blue wavelengths spread out and color the sky in the daytime.`;
  }

  if (matchPhrase(prompt, ['what is gravity', 'define gravity', 'gravity'])) {
    return `🔬 ${engineName} says: Gravity is the force that pulls objects toward each other. It keeps our feet on the ground, makes the moon orbit the Earth, and causes objects to fall when you drop them.`;
  }

  if (matchPhrase(prompt, ['what is photosynthesis', 'define photosynthesis', 'photosynthesis'])) {
    return `🧪 ${engineName} says: Photosynthesis is the process plants use to turn sunlight into food. They absorb light through leaves, combine water and carbon dioxide, and create sugar while releasing oxygen.`;
  }

  if (matchPhrase(prompt, ['what is matter', 'define matter', 'matter'])) {
    return `⚗️ ${engineName} says: Matter is anything that has mass and takes up space. Solids, liquids, and gases are all forms of matter, and everything around you is made of tiny particles called atoms and molecules.`;
  }

  if (matchPhrase(prompt, ['why do we have seasons', 'seasons', 'earth tilt', 'seasons happen'])) {
    return `🌍 ${engineName} says: Seasons occur because Earth tilts on its axis while orbiting the sun. This tilt changes how directly sunlight hits different parts of Earth, creating warmer summers and colder winters over the year.`;
  }

  if (matchPhrase(prompt, ['what percent of the air is oxygen', 'percent of the air', 'percent of air', 'what percent of air is oxygen'])) {
    return `🔬 ${engineName} says: Oxygen makes up about 21% of Earth's atmosphere by volume. Nitrogen is the majority at about 78%, and the remaining 1% is other gases.`;
  }

  if (matchPhrase(prompt, ['what do we breathe', 'we breathe', 'breathe', 'air we breathe', 'oxygen'])) {
    return `🌬️ ${engineName} says: We breathe air, which is mostly nitrogen and oxygen. Our lungs take in oxygen and send it into the blood, and we breathe out carbon dioxide as a waste gas.`;
  }

  if (matchPhrase(prompt, ['what is electricity', 'define electricity', 'electricity'])) {
    return `⚡ ${engineName} says: Electricity is the movement of charged particles, usually electrons. It flows through wires, powers devices, and lights up our homes, and it is one of the most useful forms of energy in everyday life.`;
  }

  if (matchPhrase(prompt, ['what is an atom', 'define atom', 'atom'])) {
    return `🧪 ${engineName} says: An atom is the smallest unit of an element that still has the element's properties. It consists of a nucleus made of protons and neutrons, with electrons moving around it.`;
  }

  if (matchPhrase(prompt, ['what are cells', 'define cells', 'cell'])) {
    return `🧪 ${engineName} says: Cells are the basic living units of all plants and animals. Each cell can make energy, grow, and carry messages to help the body function properly.`;
  }

  if (matchPhrase(prompt, ['what is energy', 'define energy', 'energy'])) {
    return `⚡ ${engineName} says: Energy is the ability to do work or cause change. It can appear as motion, heat, light, or stored power, and it is essential for everything from running to growing.`;
  }

  if (matchPhrase(prompt, ['what is', 'who is', 'define', 'explain', 'tell me about', 'why'])) {
    return `🔬 ${engineName} says: Science is the practice of asking questions and finding answers using observation and evidence. Ask me about the natural world, and I will give you a clear, detailed explanation that helps you understand.`;
  }

  return `🌟 ${engineName} says: Science is full of curious questions and exciting answers. I can explain ideas from atoms to planets with details, examples, and simple language that makes learning fun.`;
}
