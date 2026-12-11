// In-memory store. Data resets whenever the server restarts.
const kudosList = [];

class Kudos {
  constructor(name, message) {
    this.name = name;
    this.message = message;
    this.createdAt = new Date().toISOString();
  }
}

function addKudos(name, message) {
  const cleanName = typeof name === 'string' ? name.trim() : '';
  const cleanMessage = typeof message === 'string' ? message.trim() : '';

  if (!cleanName || !cleanMessage) {
    throw new Error('Name and message are both required.');
  }

  const kudos = new Kudos(cleanName, cleanMessage);
  kudosList.unshift(kudos); // newest first
  return kudos;
}

function getAllKudos() {
  return kudosList;
}

function clearKudos() {
  kudosList.length = 0;
}

module.exports = { Kudos, addKudos, getAllKudos, clearKudos };
