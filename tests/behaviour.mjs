// Behaviour tests for the Exam Lab (docs/app/app.js).
// Dependency-free: app.js runs inside a Node vm context against a small DOM stub,
// with a controllable clock, so each regression fixed in January 2027 has a test.
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';

// Normalise line endings so the checks behave the same on a Windows (CRLF) checkout.
const readText = path => readFileSync(path, 'utf8').replace(/\r\n?/g, '\n');

const html = readText('docs/app/index.html');
const source = readText('docs/app/app.js');

class ClassList {
  constructor(owner) { this.owner = owner; this.set = new Set(); }
  add(...names) { names.forEach(name => this.set.add(name)); }
  remove(...names) { names.forEach(name => this.set.delete(name)); }
  contains(name) { return this.set.has(name); }
  toggle(name, force) {
    const on = force === undefined ? !this.set.has(name) : Boolean(force);
    if (on) this.set.add(name); else this.set.delete(name);
    return on;
  }
}

class Node {
  constructor(tagName) {
    this.tagName = tagName.toUpperCase();
    this.children = [];
    this.parent = null;
    this.attributes = {};
    this.dataset = {};
    this.style = {};
    this.classList = new ClassList(this);
    this.listeners = {};
    this.text = '';
    this.hidden = false;
    this.value = '';
    this.open = false;
    this.offsetLeft = 0;
    this.calls = [];
  }
  get options() { return this.children; }
  get firstElementChild() { return this.children[0] || null; }
  get childElementCount() { return this.children.length; }
  get className() { return [...this.classList.set].join(' '); }
  set className(value) { this.classList.set = new Set(String(value).split(/\s+/).filter(Boolean)); }
  get id() { return this.attributes.id || ''; }
  set id(value) { this.attributes.id = value; }
  get textContent() { return this.text + this.children.map(child => child.textContent).join(''); }
  set textContent(value) { this.children = []; this.text = String(value); }
  get innerHTML() { return this.textContent; }
  set innerHTML(value) { this.children = []; this.text = String(value).replace(/<[^>]+>/g, ''); }
  setAttribute(name, value) { this.attributes[name] = String(value); }
  getAttribute(name) { return this.attributes[name] ?? null; }
  removeAttribute(name) { delete this.attributes[name]; }
  append(...nodes) { nodes.forEach(node => { const child = typeof node === 'string' ? textNode(node) : node; child.parent = this; this.children.push(child); }); }
  appendChild(node) { this.append(node); return node; }
  replaceChildren(...nodes) { this.children = []; this.text = ''; this.append(...nodes); }
  addEventListener(type, handler) { (this.listeners[type] ||= []).push(handler); }
  dispatch(type, event = {}) { (this.listeners[type] || []).forEach(handler => handler({ target: this, preventDefault() {}, ...event })); }
  click() { this.dispatch('click'); }
  focus() { this.calls.push(['focus']); }
  scrollIntoView(options) { this.calls.push(['scrollIntoView', options]); }
  scrollTo(options) { this.calls.push(['scrollTo', options]); }
  remove() { if (this.parent) this.parent.children = this.parent.children.filter(child => child !== this); }
  matches(selector) {
    return selector.split(',').some(part => {
      const simple = part.trim().split(/\s+/).pop();
      const tokens = simple.match(/#[\w-]+|\.[\w-]+|\[[^\]]+\]|^[a-z]+/gi) || [];
      return tokens.length > 0 && tokens.every(token => {
        if (token.startsWith('#')) return this.id === token.slice(1);
        if (token.startsWith('.')) return this.classList.contains(token.slice(1));
        if (token.startsWith('[')) {
          const [, name, , expected] = token.match(/^\[([\w-]+)(=["']?([^"'\]]*)["']?)?\]$/) || [];
          const actual = name?.startsWith('data-')
            ? this.dataset[name.slice(5).replace(/-(\w)/g, (_, letter) => letter.toUpperCase())]
            : this.attributes[name];
          return actual !== undefined && (expected === undefined || String(actual) === expected);
        }
        return this.tagName === token.toUpperCase();
      });
    });
  }
  closest(selector) { for (let node = this; node; node = node.parent) if (node.matches(selector)) return node; return null; }
  walk(visit) { this.children.forEach(child => { visit(child); child.walk(visit); }); }
  querySelectorAll(selector) { const found = []; this.walk(node => { if (node.matches(selector)) found.push(node); }); return found; }
  querySelector(selector) { return this.querySelectorAll(selector)[0] || null; }
}
const textNode = value => { const node = new Node('#text'); node.text = String(value); return node; };

function boot({ now, stored } = {}) {
  let clock = now ?? Date.parse('2027-01-01T12:00:00+08:00');
  const intervals = new Map();
  let nextTimer = 1;
  const body = new Node('body');
  const make = (tag, props = {}, parent = body) => { const node = new Node(tag); Object.assign(node, props); parent.append(node); return node; };
  const tabs = make('nav'); tabs.className = 'tabs';
  for (const [, view] of html.matchAll(/class="tab[^"]*"[^>]*data-view="([\w-]+)"/g)) {
    const tab = make('button', {}, tabs); tab.className = 'tab'; tab.dataset.view = view; tab.setAttribute('role', 'tab');
  }
  const views = [...html.matchAll(/<section[^>]*class="view[^"]*"[^>]*>/g)].map(match => match[0].match(/id="([\w-]+)"/)[1]);
  for (const id of views) { const view = make('section'); view.id = id; view.className = id === 'dashboard' ? 'view active' : 'view'; }
  const finalBox = make('div'); finalBox.className = 'box';
  const final = make('span', {}, finalBox); final.id = 'final-countdown';
  const finalTag = html.match(/<[^>]*data-countdown="2027-02-02[^>]*>/)?.[0] || '';
  final.dataset.countdown = finalTag.match(/data-countdown="([^"]+)"/)?.[1];
  if (/data-exam-day="true"/.test(finalTag)) final.dataset.examDay = 'true';
  const oldBox = make('div'); oldBox.className = 'box';
  const old = make('span', {}, oldBox); old.dataset.countdown = '2026-08-24T10:00:00+08:00';
  const document = {
    body, hidden: false, listeners: {},
    createElement: tag => new Node(tag),
    createTextNode: textNode,
    addEventListener(type, handler) { (this.listeners[type] ||= []).push(handler); },
    querySelectorAll: selector => body.querySelectorAll(selector),
    querySelector(selector) {
      const found = body.querySelector(selector);
      if (found || !/^#[\w-]+$/.test(selector)) return found;
      const created = make('div'); created.id = selector.slice(1); return created;
    }
  };
  const store = new Map(stored ? [['neur3301-exam-lab-v4', JSON.stringify(stored)]] : []);
  class FakeDate extends Date {
    constructor(...args) { if (args.length) super(...args); else super(clock); }
    static now() { return clock; }
  }
  const context = vm.createContext({
    document, console, Math, JSON, Object, Array, Set, Map, Number, String, Boolean, RegExp, Error, Date: FakeDate,
    navigator: {},
    localStorage: { getItem: key => store.get(key) ?? null, setItem: (key, value) => store.set(key, String(value)), removeItem: key => store.delete(key) },
    // Only the one-second answer-timer interval is tracked; the hourly countdown refresh is ignored.
    setInterval: (handler, delay) => { const id = nextTimer++; if (delay === 1000) intervals.set(id, handler); return id; },
    clearInterval: id => { intervals.delete(id); },
    setTimeout: () => 0, clearTimeout: () => {},
    confirm: () => true, alert: () => {}, URL: { createObjectURL: () => '', revokeObjectURL: () => {} }, Blob: class {}
  });
  context.window = context;
  vm.runInContext(source, context, { filename: 'docs/app/app.js' });
  return {
    document, body, intervals, final, finalBox, old, oldBox,
    run: code => vm.runInContext(code, context),
    advance: ms => { clock += ms; },
    key: (target, key) => {
      let prevented = false;
      document.listeners.keydown.forEach(handler => handler({ target, key, ctrlKey: false, metaKey: false, altKey: false, preventDefault() { prevented = true; } }));
      return prevented;
    }
  };
}

const tests = [];
const test = (name, fn) => tests.push([name, fn]);

test('Enter and Space on a focused flashcard button are not hijacked', () => {
  const app = boot();
  app.run("switchView('cards')");
  assert.equal(app.run('cardRevealed'), false);
  const good = app.document.querySelector('#good-card');
  const button = new Node('button'); good.append(button);
  for (const key of ['Enter', ' ']) {
    assert.equal(app.key(button, key), false, `${JSON.stringify(key)} on a button must keep its default action`);
    assert.equal(app.run('cardRevealed'), false, `${JSON.stringify(key)} on a button must not flip the card`);
  }
  const summary = new Node('summary'); app.body.append(summary);
  app.key(summary, 'Enter');
  assert.equal(app.run('cardRevealed'), false, 'Enter on a <summary> must not flip the card');
});

test('Space and Enter still flip the card when no control has focus', () => {
  const app = boot();
  app.run("switchView('cards')");
  assert.equal(app.key(app.body, ' '), true, 'Space on the page must be consumed');
  assert.equal(app.run('cardRevealed'), true);
  app.key(app.body, 'Enter');
  assert.equal(app.run('cardRevealed'), false);
});

test('Letter shortcuts still rate a revealed card from a focused button', () => {
  const app = boot();
  app.run("switchView('cards'); revealCard();");
  const before = app.run('cardIndex');
  const button = new Node('button'); app.body.append(button);
  app.key(button, 'g');
  assert.equal(Object.keys(app.run('state.cards')).length, 1, 'G must record a rating');
  assert.ok(app.run('state.cards')[before], 'the rating belongs to the card that was showing');
});

test('Answer timer follows the wall clock when interval ticks are missed', () => {
  const app = boot();
  app.run('toggleAnswerTimer()');
  assert.equal(app.intervals.size, 1, 'starting the timer schedules one interval');
  app.advance(90_000); // tab in the background: no ticks delivered
  app.document.listeners.visibilitychange.forEach(handler => handler());
  assert.equal(app.run('answerRemainingSeconds'), 30 * 60 - 90);
  assert.equal(app.document.querySelector('#answer-timer').textContent, '28:30');
  app.advance(10_000);
  [...app.intervals.values()][0](); // a single late tick
  assert.equal(app.run('answerRemainingSeconds'), 30 * 60 - 100);
});

test('Pausing keeps the remaining time and resuming sets a new deadline', () => {
  const app = boot();
  app.run('toggleAnswerTimer()');
  app.advance(60_000);
  app.run('toggleAnswerTimer()'); // pause
  assert.equal(app.intervals.size, 0);
  assert.equal(app.run('answerRemainingSeconds'), 29 * 60);
  app.advance(600_000); // paused time must not count
  app.run('toggleAnswerTimer()'); // resume
  app.advance(30_000);
  app.run('syncAnswerTimer()');
  assert.equal(app.run('answerRemainingSeconds'), 29 * 60 - 30);
});

test('Answer timer stops at zero and clears its interval', () => {
  const app = boot();
  app.run('toggleAnswerTimer()');
  app.advance(31 * 60_000);
  app.run('syncAnswerTimer()');
  assert.equal(app.run('answerRemainingSeconds'), 0);
  assert.equal(app.intervals.size, 0);
  assert.equal(app.run('answerDeadline'), null);
  assert.equal(app.document.querySelector('#answer-timer').textContent, '00:00');
});

test('Final countdown counts whole days to Tuesday 2 February 2027', () => {
  const app = boot({ now: Date.parse('2027-01-01T12:00:00+08:00') });
  assert.equal(app.final.dataset.countdown, '2027-02-02T00:00:00+08:00');
  assert.equal(new Date(app.final.dataset.countdown).getUTCDay(), 1, '00:00 AWST on Tuesday is Monday in UTC');
  assert.match(app.final.textContent, /^32 days to exam day/);
  assert.equal(app.finalBox.classList.contains('passed'), false);
  assert.equal(app.old.textContent, 'Date passed');
  assert.equal(app.oldBox.classList.contains('passed'), true, 'past assessments are flagged so phones can hide them');
});

test('Final countdown handles the day before, exam day and the day after', () => {
  const eve = boot({ now: Date.parse('2027-02-01T09:00:00+08:00') });
  assert.match(eve.final.textContent, /^1 day to exam day/);
  const day = boot({ now: Date.parse('2027-02-02T09:00:00+08:00') });
  assert.match(day.final.textContent, /^Exam day/);
  assert.equal(day.finalBox.classList.contains('passed'), false, 'the exam-day box must stay visible on the day');
  const after = boot({ now: Date.parse('2027-02-03T09:00:00+08:00') });
  assert.equal(after.final.textContent, 'Date passed');
  assert.equal(after.finalBox.classList.contains('passed'), true);
});

test('Lecture briefs render collapsed, one per lecture with notes, with a jump index', () => {
  const app = boot();
  const briefs = app.document.querySelectorAll('.lecture-brief');
  const expected = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 24, 25, 26, 27, 28, 29, 30];
  assert.deepEqual(briefs.map(brief => brief.id), expected.map(id => `brief-${id}`));
  assert.ok(briefs.every(brief => brief.tagName === 'DETAILS' && brief.open === false), 'briefs start collapsed');
  assert.ok(briefs.every(brief => brief.children[0]?.tagName === 'SUMMARY'), 'each brief opens from a <summary>');
  const jumps = app.document.querySelector('#brief-index').children;
  assert.equal(jumps.length, expected.length);
  jumps[4].click();
  assert.equal(app.document.querySelector('#brief-5').open, true, 'the jump button opens its brief');
  assert.equal(app.document.querySelector('#brief-6').open, false);
  app.run('setAllBriefs(true)');
  assert.ok(briefs.every(brief => brief.open));
  app.run('setAllBriefs(false)');
  assert.ok(briefs.every(brief => !brief.open));
});

test('New briefs show the lecture-note section for each mechanism chain and experiment', () => {
  const app = boot();
  for (const id of [5, 6, 7]) {
    const lines = app.document.querySelector(`#brief-${id}`).querySelectorAll('.item-source');
    assert.ok(lines.length >= 5, `Lecture ${id} brief shows source lines`);
    assert.ok(lines.every(line => /^Source: (L0\d_\w+\.md )?§ \S/.test(line.textContent)), `Lecture ${id} source lines name a note section`);
  }
});

test('Practise button in a brief draws a fresh question from that lecture', () => {
  const app = boot();
  app.run("document.querySelector('#quiz-block').value = 'Lecture 5'; switchView('quiz');");
  const seen = new Set();
  const practise = app.document.querySelector('#brief-5').querySelectorAll('button').find(button => /Practise Lecture 5/.test(button.textContent));
  for (let round = 0; round < 12; round += 1) {
    practise.click();
    assert.equal(app.run('activeQuestion.lecture'), 5);
    seen.add(app.run('activeQuestion.id'));
  }
  assert.ok(seen.size > 1, 'repeated presses must not keep reopening one question');
  assert.equal(app.document.querySelector('#quiz-block').value, 'Lecture 5');
});

test('Switching view scrolls the tab bar and the panel into place', () => {
  const app = boot();
  const bar = app.document.querySelector('.tabs');
  const tab = bar.children.find(child => child.dataset.view === 'errors');
  tab.offsetLeft = 400;
  app.run("switchView('errors')");
  const [method, options] = bar.calls.at(-1);
  assert.equal(method, 'scrollTo');
  assert.equal(options.left, 388, 'the active tab is brought to the left edge of the tab bar');
  assert.equal(app.document.querySelector('#errors').calls.at(-1)[0], 'scrollIntoView');
  assert.equal(tab.getAttribute('aria-selected'), 'true');
  assert.equal(app.document.querySelectorAll('.view.active').length, 1);
});

test('A cited flashcard shows its source only after it is revealed', () => {
  const app = boot();
  const index = app.run('cards.findIndex(card => card.length === 3)');
  assert.ok(index >= 0);
  app.run(`cardIndex = ${index}; cardRevealed = false; renderCard();`);
  const line = app.document.querySelector('#card-source');
  assert.equal(line.hidden, true);
  app.run('revealCard()');
  assert.equal(line.hidden, false);
  assert.match(line.textContent, /^Source: L\d\d_\w+\.md § /);
  assert.equal(app.document.querySelector('#card-total').textContent, String(app.run('cards.length')));
});

test('A cited MCQ shows its lecture-note source after it is answered', () => {
  const app = boot();
  app.run("activeQuestion = questions.find(question => question.id === 'l5-potency-series'); questionAnswered = false; renderQuestion(); answerQuestion(activeQuestion.answer);");
  assert.match(app.document.querySelector('#question-explanation').textContent, /Source: L05_Cell_Lineage\.md § What you need to know cold #1/);
});

test('Saved progress from before this update still loads and keeps its card ratings', () => {
  const stored = {
    version: 4, done: [1, 5],
    quiz: { correct: 1, attempts: 2, items: { 'l1-origin': { attempts: 2, correct: 1 } } },
    cards: { 12: { rating: 'good', due: '2027-01-03T00:00:00.000Z', intervalDays: 3, ease: 2.5, reviews: 1, lapses: 0 } },
    answers: {}, errors: []
  };
  const app = boot({ stored });
  assert.equal(app.run('state.quiz.attempts'), 2);
  assert.equal(app.run("state.quiz.items['l1-origin'].correct"), 1, 'question ids were kept, so item history still matches');
  assert.equal(app.run('state.cards[12].reviews'), 1, 'card 12 keeps its index and its rating');
  assert.equal(app.run('state.done.length'), 2);
  assert.equal(app.run('cards[12][0]'), 'Mini frequency vs amplitude?', 'new cards were appended, not inserted');
});

test('Study Lab tools pill does not block taps on the page beneath it', () => {
  const enhance = readText('docs/study-lab/assets/synapse-enhance.js');
  assert.match(enhance, /#\$\{PANEL_ID\}\{ pointer-events:none; \}/, 'the fixed container ignores pointer events');
  assert.match(enhance, /\.se-card, #\$\{PANEL_ID\} \.se-toggle\{ pointer-events:auto; \}/, 'the pill and the open card stay clickable');
  const phone = enhance.slice(enhance.indexOf('@media (max-width:640px)'));
  assert.ok(!/#\$\{PANEL_ID\}\{[^}]*left:8px/.test(phone), 'the closed panel must not stretch across a phone screen');
  assert.match(phone, /#\$\{PANEL_ID\}\.open\{ left:8px; max-width:none; \}/, 'only the open panel spans the width');
  assert.match(phone, /body\{ padding-bottom:68px; \}/, 'the last line of content can scroll clear of the pill');
});

test('Sticky tab bar and brief layout rules that fix the phone view are present', () => {
  const css = readText('docs/app/styles.css');
  assert.match(css, /\.tabs\s*\{[^}]*position:\s*sticky/, 'tab bar stays reachable while scrolling');
  assert.match(css, /\.brief-body\s*\{[^}]*grid-template-columns:\s*minmax\(0,\s*1fr\)/, 'brief columns may shrink, so long lines wrap inside the screen');
  assert.match(css, /\.view\s*\{[^}]*scroll-margin-top/, 'a switched-to panel is not hidden under the sticky header');
  assert.match(css, /\.passed/, 'past assessment boxes can be hidden on phones');
});

let failed = 0;
for (const [name, fn] of tests) {
  try { fn(); console.log(`ok - ${name}`); }
  catch (error) { failed += 1; console.error(`not ok - ${name}\n  ${process.env.DEBUG ? error.stack : error.message}`); }
}
if (failed) { console.error(`${failed} of ${tests.length} behaviour tests failed`); process.exit(1); }
console.log(`Behaviour: ${tests.length} tests passed.`);
