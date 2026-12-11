const test = require('node:test');
const assert = require('node:assert');
const { addKudos, getAllKudos, clearKudos } = require('../kudos');

test.beforeEach(() => clearKudos());

test('addKudos stores a kudos with name and message', () => {
  const k = addKudos('Asha', 'Great demo today!');
  assert.strictEqual(k.name, 'Asha');
  assert.strictEqual(k.message, 'Great demo today!');
  assert.strictEqual(getAllKudos().length, 1);
});

test('getAllKudos returns newest first', () => {
  addKudos('First', 'one');
  addKudos('Second', 'two');
  assert.strictEqual(getAllKudos()[0].name, 'Second');
});

test('addKudos rejects an empty name or message', () => {
  assert.throws(() => addKudos('', 'hello'));
  assert.throws(() => addKudos('Asha', '   '));
});
