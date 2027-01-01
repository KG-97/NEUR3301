// Content checks for the January 2027 exam-prep update.
// Every citation must resolve to a real lecture note, a real heading in it and,
// where a point number is given, a real numbered point under that heading.
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import assert from 'node:assert/strict';

const NOTE_DIR = 'docs/resources/lectures';
const NOTED = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 24, 25, 26, 27, 28, 29, 30];
const NO_NOTES = [14, 15, 16, 17, 18, 19, 20, 21, 22, 23];
// Git on Windows checks text files out with CRLF line endings. Every file is
// read through this helper so line-based checks see the same text on any system.
const readText = path => readFileSync(path, 'utf8').replace(/\r\n?/g, '\n');
const script = readText('docs/app/app.js');
const literal = (name, closer = '\n];') => {
  const open = script.indexOf(`const ${name} = `);
  assert.notEqual(open, -1, `app.js: ${name} not found`);
  const start = script.indexOf(closer === '\n];' ? '[' : '{', open);
  return Function(`"use strict"; return (${script.slice(start, script.indexOf(closer, open) + 2)});`)();
};
const questions = literal('questions');
const cards = literal('cards');
const briefs = literal('lectureBriefs');
const prompts = literal('answerPrompts');

// ---- note index: file -> heading -> Set of numbered points under that heading
const notes = new Map();
const noteFileByLecture = new Map();
for (const file of readdirSync(NOTE_DIR).filter(name => /^L\d\d_.*\.md$/.test(name))) {
  const headings = new Map();
  const open = []; // stack of { level, points }
  let fenced = false;
  for (const line of readText(`${NOTE_DIR}/${file}`).split(/\r?\n/)) {
    if (/^\s*```/.test(line)) { fenced = !fenced; continue; }
    if (fenced) continue;
    const heading = line.match(/^(#{2,4})\s+(.*?)\s*$/);
    if (heading) {
      const level = heading[1].length;
      while (open.length && open.at(-1).level >= level) open.pop();
      const entry = { level, points: new Set() };
      assert.ok(!headings.has(heading[2]), `${file}: duplicate heading "${heading[2]}" makes citations ambiguous`);
      headings.set(heading[2], entry.points);
      open.push(entry);
      continue;
    }
    const point = line.match(/^\s{0,3}(\d+)\.\s/);
    if (point) open.forEach(entry => entry.points.add(Number(point[1])));
  }
  notes.set(file, headings);
  noteFileByLecture.set(Number(file.slice(1, 3)), file);
}
assert.deepEqual([...noteFileByLecture.keys()].sort((a, b) => a - b), NOTED, 'lecture notes exist for exactly Lectures 1-13 and 24-30');

const expandPoints = (text, where) => text.split(',').flatMap(part => {
  const range = part.trim().match(/^(\d+)(?:[–-](\d+))?$/);
  assert.ok(range, `${where}: cannot read point list "#${text}"`);
  const from = Number(range[1]), to = Number(range[2] ?? range[1]);
  assert.ok(to >= from, `${where}: reversed range "#${text}"`);
  return Array.from({ length: to - from + 1 }, (_, index) => from + index);
});

// Citations in one source are joined with a semicolon; headings never contain "; §".
const SEPARATOR = /\s*;\s*(?=(?:L\d\d_\w+\.md\s+)?§)/;
let resolved = 0;
// One citation: "<file.md> § <heading>[ #points]"; defaultFile is used when the file is omitted.
function checkCitation(citation, where, defaultFile) {
  const match = citation.trim().match(/^(?:(L\d\d_\w+\.md)\s+)?§\s+(.+?)(?:\s+#([\d–\-, ]+))?$/);
  assert.ok(match, `${where}: malformed citation "${citation}"`);
  const file = match[1] || defaultFile;
  assert.ok(file, `${where}: citation "${citation}" names no lecture file`);
  assert.ok(notes.has(file), `${where}: lecture file ${file} does not exist`);
  const points = notes.get(file).get(match[2]);
  assert.ok(points, `${where}: ${file} has no heading "${match[2]}"`);
  if (match[3]) {
    for (const point of expandPoints(match[3], where)) {
      assert.ok(points.has(point), `${where}: ${file} § ${match[2]} has no point #${point}`);
    }
  }
  resolved += 1;
  return file;
}
const checkSource = (source, where, defaultFile) => {
  assert.equal(typeof source, 'string', `${where}: missing source`);
  return source.split(SEPARATOR).map(part => checkCitation(part, where, defaultFile));
};
// Bracketed tags inside brief text: "... [§ Heading #n; § Other]"
const checkTags = (text, where, defaultFile, required = true) => {
  const tags = [...String(text).matchAll(/\[((?:L\d\d_\w+\.md\s+)?§[^\]]+)\]/g)];
  if (required) assert.ok(tags.length > 0, `${where}: no lecture-note tag in "${String(text).slice(0, 60)}…"`);
  tags.forEach(tag => tag[1].split(SEPARATOR).forEach(part => checkCitation(part, where, defaultFile)));
};

// ---- audit ledger: the record of what existed before this update
const ledgerPath = 'docs/resources/audit/NEUR3301_Content_Audit_2027-01.tsv';
const [header, ...ledgerLines] = readText(ledgerPath).trim().split(/\r?\n/);
assert.equal(header, 'type\tid\tlecture\tverdict\tstatus\tlecture_file\tsection\tnote\titem_text');
const ledger = ledgerLines.map(line => { const [type, id, lecture, verdict, status, file, section, note, text] = line.split('\t'); return { type, id, lecture, verdict, status, file, section, note, text }; });
const audited = type => ledger.filter(row => row.type === type);
assert.equal(audited('mcq').length, 142, 'ledger covers all 142 original MCQs');
assert.equal(audited('card').length, 66, 'ledger covers all 66 original cards');
assert.equal(audited('prompt').length, 12, 'ledger covers all 12 long-answer prompts');
assert.equal(new Set(ledger.map(row => `${row.type}:${row.id}`)).size, ledger.length, 'ledger has no duplicate rows');
for (const row of ledger) {
  const where = `audit ${row.type} ${row.id}`;
  assert.ok(['correct', 'wrong', 'no source'].includes(row.verdict), `${where}: unknown verdict ${row.verdict}`);
  if (row.verdict !== 'no source') {
    assert.ok(notes.has(row.file), `${where}: verdict "${row.verdict}" needs an existing lecture file, got "${row.file}"`);
    assert.ok(row.section && row.section !== '—', `${where}: verdict "${row.verdict}" needs a section`);
  }
  if (row.verdict === 'wrong') assert.equal(row.status, 'fixed', `${where}: wrong items must be fixed`);
  if (row.verdict === 'wrong') assert.match(row.note, /Fix: /, `${where}: wrong items must record the fix`);
  if (row.verdict === 'no source') assert.ok(row.note.length > 10, `${where}: "no source" needs a reason`);
}
const auditedQuestionIds = new Set(audited('mcq').map(row => row.id));
assert.deepEqual(prompts.map(prompt => prompt.id).sort(), audited('prompt').map(row => row.id).sort(), 'ledger prompt ids match the app');
assert.ok(cards.slice(0, 66).every((card, index) => audited('card').some(row => Number(row.id) === index && row.text === card[0])), 'original cards keep their index and front text');

// ---- MCQs
const newQuestions = questions.filter(question => !auditedQuestionIds.has(question.id));
assert.equal(questions.length - newQuestions.length, 142, 'no original question id was removed or renamed');
assert.equal(newQuestions.length, 96);
for (const question of questions) {
  const where = `MCQ ${question.id}`;
  if (!auditedQuestionIds.has(question.id)) assert.ok(question.source, `${where}: questions added after the audit must cite a lecture note`);
  if (!question.source) continue;
  const files = checkSource(question.source, where);
  assert.ok(!NO_NOTES.includes(question.lecture), `${where}: Lectures 14-23 have no notes and cannot be cited`);
  if (!auditedQuestionIds.has(question.id)) {
    assert.ok(files.includes(noteFileByLecture.get(question.lecture)), `${where}: must cite its own lecture's note`);
    assert.equal(question.options.length, 4, `${where}: four options`);
    assert.equal(new Set(question.options).size, 4, `${where}: options must differ`);
    assert.ok(question.explanation.length > 60 && question.trap.length > 20, `${where}: needs an explanation and a trap`);
  }
}
// Wrong items from the audit now carry the note section that corrects them.
for (const id of audited('mcq').filter(row => row.verdict === 'wrong').map(row => row.id)) {
  assert.ok(questions.find(question => question.id === id)?.source, `MCQ ${id}: corrected item must cite the note it was corrected against`);
}
for (const lecture of NOTED) {
  const all = questions.filter(question => question.lecture === lecture);
  assert.ok(all.length >= 10, `Lecture ${lecture} needs at least 10 MCQs; found ${all.length}`);
}
for (const lecture of [5, 6, 7]) {
  const added = newQuestions.filter(question => question.lecture === lecture);
  assert.ok(added.length >= 10, `Lecture ${lecture} needs at least 10 new exam-style MCQs; found ${added.length}`);
  const spread = new Set(added.map(question => question.answer));
  assert.equal(spread.size, 4, `Lecture ${lecture}: new MCQs must use every answer position`);
}
// Nothing was written for lectures without notes.
for (const lecture of NO_NOTES) {
  const before = audited('mcq').filter(row => Number(row.lecture) === lecture).length;
  assert.equal(questions.filter(question => question.lecture === lecture).length, before, `Lecture ${lecture}: no MCQs may be added without a lecture note`);
  assert.ok(!briefs.some(brief => brief.id === lecture), `Lecture ${lecture}: no brief may be added without a lecture note`);
}

// ---- option length must not give the answer away
// The app shuffles the options, so length is the only cue left. In each group the
// correct option may be the longest in at most 30% of MCQs and the shortest in at
// most 30%. A tie for longest or shortest counts against the limit.
const LENGTH_LIMIT = 0.3;
const lengthCue = list => {
  let longest = 0, shortest = 0;
  for (const question of list) {
    const lengths = question.options.map(option => option.length);
    const wrong = lengths.filter((_, index) => index !== question.answer);
    if (lengths[question.answer] >= Math.max(...wrong)) longest += 1;
    if (lengths[question.answer] <= Math.min(...wrong)) shortest += 1;
  }
  return { longest, shortest, total: list.length };
};
const percent = (count, total) => `${(100 * count / total).toFixed(1)}%`;
const originalQuestions = questions.filter(question => auditedQuestionIds.has(question.id));
for (const [label, list] of [['all MCQs', questions], ['the 142 original MCQs', originalQuestions], ['the 96 new MCQs', newQuestions]]) {
  const { longest, shortest, total } = lengthCue(list);
  assert.ok(longest <= LENGTH_LIMIT * total, `Answer length is a cue: the correct option is the longest in ${longest} of ${total} (${percent(longest, total)}) of ${label}; the limit is 30%`);
  assert.ok(shortest <= LENGTH_LIMIT * total, `Answer length is a cue: the correct option is the shortest in ${shortest} of ${total} (${percent(shortest, total)}) of ${label}; the limit is 30%`);
}
const lengthSummary = lengthCue(questions);

// ---- cards
const cardsByLecture = new Map(NOTED.map(lecture => [lecture, 0]));
audited('card').filter(row => row.verdict !== 'no source').forEach(row => {
  const lecture = Number(row.file.slice(1, 3));
  cardsByLecture.set(lecture, cardsByLecture.get(lecture) + 1);
});
cards.forEach((card, index) => {
  const where = `card ${index} "${card[0]}"`;
  if (index >= 66) assert.equal(card.length, 3, `${where}: cards added after the audit must cite a lecture note`);
  if (card.length < 3) return;
  const files = checkSource(card[2], where);
  if (index >= 66) {
    const lecture = Number(files[0].slice(1, 3));
    cardsByLecture.set(lecture, cardsByLecture.get(lecture) + 1);
  }
});
for (const [lecture, count] of cardsByLecture) {
  assert.ok(count >= 4, `Lecture ${lecture} needs at least 4 note-supported flashcards; found ${count}`);
}

// ---- briefs
assert.deepEqual(briefs.map(brief => brief.id), NOTED, 'one brief for each lecture that has notes');
for (const brief of briefs) {
  assert.equal(brief.download, `../resources/lectures/${noteFileByLecture.get(brief.id)}`, `Lecture ${brief.id} brief links its own note`);
}
for (const brief of briefs.filter(item => [5, 6, 7].includes(item.id))) {
  const where = `Lecture ${brief.id} brief`;
  assert.equal(brief.note, noteFileByLecture.get(brief.id), `${where}: note field names its lecture file`);
  assert.match(brief.scope, /unconfirmed/i, `${where}: date and lecturer stay flagged as unconfirmed`);
  brief.outcomes.forEach((item, index) => checkTags(item, `${where} outcome ${index + 1}`, brief.note));
  brief.traps.forEach((item, index) => checkTags(item, `${where} trap ${index + 1}`, brief.note));
  brief.distinctions.forEach((row, index) => checkTags(row.join(' '), `${where} distinction ${index + 1}`, brief.note));
  brief.recall.forEach((row, index) => checkTags(row.join(' '), `${where} recall ${index + 1}`, brief.note));
  brief.chains.forEach((chain, index) => checkSource(chain.source, `${where} chain ${index + 1}`, brief.note));
  brief.experiments.forEach((experiment, index) => checkSource(experiment.source, `${where} experiment ${index + 1}`, brief.note));
  assert.ok(brief.references.some(reference => reference[1] === brief.download), `${where}: references include the lecture note`);
}

// ---- mock exams and marking guides
const guides = readText('docs/resources/NEUR3301_Final_Mock_Marking_Guides.md');
const lecturesCovered = new Set();
for (const paper of ['A', 'B']) {
  const mock = readText(`docs/resources/NEUR3301_Final_Mock_Exam_${paper}.md`);
  assert.match(mock, /Time allowed:\*\* 2 hours/, `mock ${paper}: two hours`);
  assert.match(mock, /Answer 4 of the 8 questions/, `mock ${paper}: four of eight`);
  assert.match(mock, /Lectures 14–22/, `mock ${paper}: states the coverage gap`);
  const asked = [...mock.matchAll(new RegExp(`^\\*\\*(${paper}\\d)\\.\\*\\* `, 'gm'))].map(match => match[1]);
  assert.deepEqual(asked, Array.from({ length: 8 }, (_, index) => `${paper}${index + 1}`), `mock ${paper}: eight numbered questions`);
  for (const id of asked) {
    const start = guides.indexOf(`### ${id} — `);
    assert.notEqual(start, -1, `marking guide for ${id} is missing`);
    const next = guides.slice(start + 4).search(/^(### |## |---)/m);
    const section = guides.slice(start, next === -1 ? undefined : start + 4 + next);
    const tagged = section.split('\n')[0].match(/\(Lectures? ([\d and,]+)\)/);
    assert.ok(tagged, `${id}: heading must name its lectures`);
    const lectures = tagged[1].match(/\d+/g).map(Number);
    const points = section.split('\n').filter(line => /^\d\. /.test(line));
    assert.equal(points.length, 5, `${id}: marking guide needs exactly five points`);
    const cited = new Set();
    points.forEach((point, index) => {
      const tags = [...point.matchAll(/\[(L\d\d_\w+\.md §[^\]]+)\]/g)];
      assert.equal(tags.length, 1, `${id} point ${index + 1}: one bracketed citation group at the end`);
      tags[0][1].split(SEPARATOR).forEach(part => cited.add(Number(checkCitation(part, `${id} point ${index + 1}`).slice(1, 3))));
    });
    for (const lecture of lectures) {
      assert.ok(NOTED.includes(lecture), `${id}: Lecture ${lecture} has no notes`);
      assert.ok(cited.has(lecture), `${id}: tagged Lecture ${lecture} but cites nothing from it`);
      lecturesCovered.add(lecture);
    }
  }
}
assert.deepEqual([...lecturesCovered].sort((a, b) => a - b), NOTED, 'the two mocks together cover every lecture that has notes');

// ---- daily plan
const plan = readText('docs/resources/NEUR3301_Final_Exam_Plan_2027.md');
const weekday = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const planRows = new Map([...plan.matchAll(/^\| \*{0,2}((?:Sun|Mon|Tue|Wed|Thu|Fri|Sat) \d{1,2} (?:Jan|Feb))\*{0,2} \| (.*) \|$/gm)].map(match => [match[1], match[2]]));
for (let day = 2; day <= 32; day += 1) {
  const date = new Date(Date.UTC(2027, 0, day));
  const label = `${weekday[date.getUTCDay()]} ${date.getUTCDate()} ${date.getUTCMonth() === 0 ? 'Jan' : 'Feb'}`;
  assert.ok(planRows.has(label), `plan is missing ${label} 2027`);
}
assert.equal(new Date(Date.UTC(2027, 1, 2)).getUTCDay(), 2, '2 February 2027 is a Tuesday');
assert.match(planRows.get('Tue 2 Feb') || '', /Final exam/, 'plan ends on exam day, Tuesday 2 February');
assert.equal([...planRows.values()].filter(row => /MOCK EXAM [AB] — 2 hours/.test(row)).length, 2, 'plan schedules two timed mock exams');
assert.match(planRows.get('Tue 19 Jan'), /MOCK EXAM A/);
assert.match(planRows.get('Tue 26 Jan'), /MOCK EXAM B/);
for (const lecture of [...NOTED, 14, 15, 16, 17, 18, 19, 20, 21, 22]) {
  const learn = [...planRows.entries()].filter(([, row]) => new RegExp(`\\*\\*Learn [^|]*\\bL${lecture}\\b`).test(row.split(' | ')[0]));
  assert.equal(learn.length, 1, `plan must schedule a first pass for Lecture ${lecture} exactly once`);
  const reviews = [...planRows.values()].filter(row => new RegExp(`\\bL${lecture}\\b`).test(row.split(' | ')[1] || '')).length;
  assert.ok(reviews >= 3, `plan must bring Lecture ${lecture} back for spaced review at least three times; found ${reviews}`);
}
for (const file of ['NEUR3301_Final_Mock_Exam_A.md', 'NEUR3301_Final_Mock_Exam_B.md', 'NEUR3301_Final_Mock_Marking_Guides.md']) {
  assert.ok(plan.includes(file) && existsSync(`docs/resources/${file}`), `plan links ${file}`);
}
for (const id of [...plan.matchAll(/`([a-z]+-[a-z-]+)`/g)].map(match => match[1])) {
  assert.ok(prompts.some(prompt => prompt.id === id), `plan names an unknown long-answer prompt: ${id}`);
}

// ---- published counts match the data
const examLab = readText('docs/app/index.html');
for (const [file, needles] of [
  ['README.md', [`${questions.length} mechanism-heavy MCQs`, `${cards.length} due-first`, 'Lectures 1–13 and 24–30']],
  ['docs/index.html', [`${questions.length} targeted MCQs`, 'Lectures 1–13 and 24–30']],
  ['docs/apps.json', [`"${questions.length} MCQs"`, 'Lectures 1–13 and 24–30']],
  ['apps/synapse/README.md', [`${questions.length} mechanism-heavy MCQs`, `${cards.length} due-first`]]
]) {
  const text = readText(file);
  needles.forEach(needle => assert.ok(text.includes(needle), `${file}: expected "${needle}"`));
}
for (const lecture of NOTED) assert.ok(examLab.includes(`value="Lecture ${lecture}"`), `MCQ filter for Lecture ${lecture}`);
for (const href of [...examLab.matchAll(/href="(\.\.\/resources\/[^"]+)"/g)].map(match => match[1])) {
  assert.ok(existsSync(`docs/app/${href}`), `Exam Lab links a missing file: ${href}`);
}
assert.match(examLab, /data-countdown="2027-02-02T00:00:00\+08:00" data-exam-day="true"/, 'Final countdown targets Tuesday 2 February 2027 (AWST)');

console.log(`Content: ${resolved} citations resolved to lecture-note sections; ${questions.length} MCQs, ${cards.length} cards, ${briefs.length} briefs, 16 mock marking guides and a 32-day plan checked.`);
console.log(`Option length: the correct option is the longest in ${lengthSummary.longest} of ${lengthSummary.total} MCQs (${percent(lengthSummary.longest, lengthSummary.total)}) and the shortest in ${lengthSummary.shortest} (${percent(lengthSummary.shortest, lengthSummary.total)}); the limit for each is 30%.`);
