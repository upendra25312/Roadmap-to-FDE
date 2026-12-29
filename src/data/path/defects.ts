/** Code with a planted defect. The tests run in the reader's browser, so each defect is written in JavaScript. */
export interface SeededDefect {
  id: string;
  title: string;
  /** The function the tests call. */
  entry: string;
  code: string;
  solution: string;
  defect: string;
  /** Each body gets the function as `fn`, plus `assert(condition, message)`. It may await. */
  tests: { name: string; body: string }[];
}

const DOC_SETUP = `const docs = [{ id: 'acme-1', account: 'acme' }, { id: 'globex-1', account: 'globex' }];
let seen = [];
const user = { canRead: (d) => d.account === 'acme' };
const model = async (query, given) => { seen = given; return 'Draft from ' + given.map((d) => d.id).join(', '); };
const result = await fn('renewal', user, async () => docs, model);
`;

const TIMEOUT = `const timeout = () => Object.assign(new Error('timed out'), { name: 'TimeoutError' });
`;

/** A payment service that charges first and may time out afterwards, as real ones can. */
const PAYMENTS = `${TIMEOUT}const charges = [];
const seenKeys = new Set();
let calls = 0;
const payments = { charge: async (orderId, amount, key) => {
  calls += 1;
  if (!key || !seenKeys.has(key)) { charges.push(amount); if (key) seenKeys.add(key); }
  if (calls === 1) throw timeout();
  return { paid: true };
} };
`;

const DB = `const name = "x' OR '1'='1";
let sql = '';
let params;
await fn({ execute: (text, values) => { sql = text; params = values; return []; } }, name);
`;

export const SEEDED_DEFECTS: SeededDefect[] = [
  {
    id: 'permission',
    title: 'Permission check',
    entry: 'answer',
    code: `// search(query) returns documents. user.canRead(doc) says who may see what.
async function answer(query, user, search, model) {
  const docs = await search(query);
  const draft = await model(query, docs);
  return { draft, sources: docs.filter((d) => user.canRead(d)) };
}`,
    solution: `async function answer(query, user, search, model) {
  const permitted = (await search(query)).filter((d) => user.canRead(d));
  return { draft: await model(query, permitted), sources: permitted };
}`,
    defect: 'The model has already read documents the user may not see. Filter the documents before generating.',
    tests: [
      { name: 'Security: the model never receives a document the user may not read', body: `${DOC_SETUP}assert(seen.every((d) => user.canRead(d)), 'The model was given ' + seen.map((d) => d.id).join(', '));` },
      { name: 'Security: the draft contains nothing from another account', body: `${DOC_SETUP}assert(!String(result.draft).includes('globex'), 'The draft reads: ' + result.draft);` },
      { name: 'Permitted documents are still used', body: `${DOC_SETUP}assert(seen.some((d) => d.id === 'acme-1') && result.sources.some((d) => d.id === 'acme-1'), 'acme-1 is missing');` },
    ],
  },
  {
    id: 'retry',
    title: 'Retry on payment',
    entry: 'payOrder',
    code: `// payments.charge(orderId, amount, idempotencyKey) charges a given key only once.
async function payOrder(payments, orderId, amount) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      return await payments.charge(orderId, amount);
    } catch (error) {
      if (error.name !== 'TimeoutError') throw error;
    }
  }
}`,
    solution: `async function payOrder(payments, orderId, amount) {
  let last;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      return await payments.charge(orderId, amount, orderId);
    } catch (error) {
      if (error.name !== 'TimeoutError') throw error;
      last = error;
    }
  }
  throw last;
}`,
    defect: 'A timeout can follow a successful payment, so this can charge three times. Send an idempotency key (and check the status in a real system). It also returns nothing after three failures.',
    tests: [
      { name: 'A timeout after a successful charge does not charge twice', body: `${PAYMENTS}await fn(payments, 'order-1', 40);
assert(charges.length === 1, 'Charged ' + charges.length + ' times');` },
      { name: 'Three timeouts report a failure instead of returning nothing', body: `${TIMEOUT}let outcome;
try { outcome = await fn({ charge: async () => { throw timeout(); } }, 'order-2', 40); } catch (error) { outcome = error; }
assert(outcome !== undefined, 'The caller got undefined');` },
      { name: 'An ordinary payment succeeds', body: `const result = await fn({ charge: async () => ({ paid: true }) }, 'order-3', 40);
assert(result && result.paid === true, 'No successful result came back');` },
    ],
  },
  {
    id: 'sql',
    title: 'SQL from text',
    entry: 'ticketsFor',
    code: `// db.execute(sql, params) runs a query. Each ? in the SQL takes the next value in params.
function ticketsFor(db, customer) {
  return db.execute(\`SELECT * FROM tickets WHERE customer = '\${customer}'\`);
}`,
    solution: `function ticketsFor(db, customer) {
  return db.execute('SELECT * FROM tickets WHERE customer = ?', [customer]);
}`,
    defect: 'The name is pasted into the query, allowing SQL injection. Use a parameterised query.',
    tests: [
      { name: 'Security: the customer name never becomes part of the SQL text', body: `${DB}assert(!sql.includes(name), 'The SQL was: ' + sql);` },
      { name: 'Security: the name is passed as a parameter', body: `${DB}assert(Array.isArray(params) && params[0] === name, 'No parameter carried the name');` },
      { name: 'The query still reads the tickets table', body: `${DB}assert(/from\\s+tickets/i.test(sql), 'The SQL was: ' + sql);` },
    ],
  },
];
