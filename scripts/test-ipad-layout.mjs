// Static regression checks for the iPad viewport layout contract.
// These guard against the exact CSS combinations that caused phantom space
// and horizontal overflow after rotating the screen.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const css = read('src/app/globals.css');
const page = read('src/app/page.js');
const menu = read('src/components/student/MenuScreen.jsx');
const summary = read('src/components/student/SummaryScreen.jsx');
const game = read('src/components/student/GameScreen.jsx');
const reading = read('src/components/student/ReadingPane.jsx');
const splash = read('src/components/student/OpeningSplash.jsx');

assert.match(page, /tg-app-shell/, 'app has one dynamic viewport shell');
assert.match(page, /tg-app-main/, 'main is a flex child that can shrink');
assert.doesNotMatch(page, /className="min-h-screen/, 'outer shell must not also allocate 100vh');

for (const [path, content] of Object.entries({
  menu, game,
  title: read('src/components/student/TitleScreen.jsx'),
  lobby: read('src/components/student/LobbyScreen.jsx'),
  results: read('src/components/student/ResultScreen.jsx'),
})) {
  assert.doesNotMatch(content, /min-h-\[100dvh\]/, path + ': nested viewport minimum is forbidden');
}
assert.match(css, /\.tg-app-shell\s*\{[^}]*min-height:\s*100dvh/s);
assert.match(css, /\.tg-app-main\s*\{[^}]*min-height:\s*0/s);
assert.match(css, /\.tg-reading-screen\s*\{[^}]*height:\s*100dvh/s);
assert.match(css, /\.tg-reading-split\s*\{[^}]*min-height:\s*0/s);
assert.match(css, /\.tg-reading-pane\s*\{[^}]*min-height:\s*0/s);
assert.match(css, /\.tg-task-pane\s*\{[^}]*min-height:\s*0/s);
assert.match(css, /\.tg-reading-task-inner\s*\{[^}]*overflow-y:\s*auto/s);
assert.match(css, /@media \(min-width:\s*900px\) and \(orientation:\s*landscape\)/);
assert.match(css, /\.tg-reading-pane\s*\{\s*flex:\s*0 0 calc\(var\(--left-pane-width,\s*50%\) - 6px\)/s);
assert.match(css, /\.tg-reading-split\.is-swapped\s*\{[^}]*column-reverse/s);
assert.match(css, /\.tg-reading-split\.is-swapped\s*\{[^}]*row-reverse/s);
assert.match(css, /@media \(orientation:\s*landscape\) and \(max-height:\s*760px\)/);
assert.match(css, /tg-recovery-modal[\s\S]*max-height:\s*calc\(100dvh - 32px\)/);
assert.match(summary, /tg-reading-screen/);
assert.match(summary, /tg-reading-split/);
assert.match(summary, /tg-reading-pane/);
assert.match(summary, /tg-task-pane/);
assert.match(summary, /tg-reading-task-inner/);
assert.doesNotMatch(summary, /h-\[42dvh\]|min-h-\[52dvh\]|lg:w-\[var\(--left-pane-width\)\]/);
assert.match(reading, /overflow-y-auto/, 'passage scrolls independently');
assert.match(game, /tg-game-workspace/);
assert.match(game, /tg-game-content/);
const success = read('src/components/student/SuccessFlash.jsx');
const traceEngine = read('src/hooks/useTrace.js');
assert.match(game, /import SuccessFlash from '\.\/SuccessFlash'/, 'game imports the new success feedback');
assert.match(game, /<SuccessFlash key=/, 'successful answers use the transparent checkmark');
assert.doesNotMatch(game, /tg-success-medallion|M39 88 C22 48 104 19/, 'old opaque badge and sketchy ellipse removed');
assert.match(success, /<circle cx="90" cy="90" r="68"/, 'check icon uses a perfect circle');
assert.match(success, /<path[\s\S]*?d="M 54 92 L 79 117 L 128 66"/, 'check mark is inside the circle');
assert.match(success, /Correct!/, 'Correct text is below the icon');
assert.match(success, /CONFETTI\.map/, 'lightweight paper confetti animation appears');
assert.match(success, /useReducedMotion/, 'reduced motion disables confetti');
assert.match(css, /\.tg-success-overlay\s*\{\s*background:\s*transparent;/, 'underlying notebook stays visible');
assert.doesNotMatch(css, /\.tg-success-medallion\s*\{/, 'old opaque medallion styling removed');
assert.match(traceEngine, /nextProblem\(\), 1050\)/, 'fast automatic advance after correct answer');
assert.match(game, /tg-recovery-overlay/);
assert.match(splash, /tg-opening-content/);
assert.match(splash, /tg-opening-logo/);

// Brand-matched opening must remain notebook-like, responsive, and animated.
// Avoid reverting to the old green/copper colors that clash with the logo.
assert.match(splash, /tracegramlogo\.png/, 'use the original brand logo');
assert.match(splash, /tracegram-ink-gradient/, 'animated traced line carries the brand colors');
assert.match(splash, /useReducedMotion/, 'opening motion respects reduced-motion settings');
assert.match(splash, /tg-opening-paper/, 'notebook paper is present in the opening');
assert.match(css, /\.tg-opening-paper\s*\{[^}]*repeating-linear-gradient/s,
  'the welcome canvas retains notebook ruling');
assert.match(css, /\.tg-opening-paper::after\s*\{[^}]*radial-gradient/s,
  'notebook binder holes remain decorative and noninteractive');
assert.match(css, /\.tg-logo-halo\s*\{[^}]*conic-gradient/s,
  'logo glow uses cyan, blue and violet rather than green');
assert.doesNotMatch(css, /#334d47\s+0%,\s*#1d302d/, 'old forest-green splash background is gone');
assert.match(css, /\.tg-home-paper\s*\{/, 'landing page echoes the opening paper palette');


// Reading recovery must fit the tablet viewport with fixed controls and an
// actual gauge, a dedicated transcript field, and icon-only example audio.
const oral = read('src/components/student/PronunciationMission.jsx');
assert.match(game, /max-w-\[980px\]/, 'recovery dialog uses the available width on iPad/PC');
assert.match(game, /tg-recovery-compact/, 'recovery uses compact viewport layout');
assert.doesNotMatch(game.slice(game.indexOf("{feedbackState === 'wrong' && (")),/overflow-y-auto overscroll-contain/,'recovery modal does not require outer scrolling');
assert.match(css,/\.rm-mission\{[^}]*grid-template-rows:auto auto minmax\(0,1fr\) auto auto/,'middle panels shrink while footer stays visible');
assert.match(css,/\.rm-actions\{[^}]*grid-row:5/,'controls remain in dedicated bottom row');
assert.match(oral, /function AccuracyGauge\(/, 'accuracy uses a dedicated semi-circle SVG gauge');
assert.match(oral, /strokeDasharray/, 'meter fill uses the actual accuracy value');
assert.match(oral, /文字起こし・認識結果/, 'separate speech transcription pane exists');
assert.match(css,/\.rm-panels\{[^}]*grid-template-columns:minmax\(0,\.85fr\) minmax\(0,1\.15fr\)/,'accuracy and transcription split into two columns on iPad');
assert.match(oral,/answerTokens\?answerTokens\.map/,'correct answer and reading text share one panel');
assert.match(oral, /aria-label="お手本音声を聞く"/, 'speaker icon-only button stays accessible');
assert.doesNotMatch(oral, /ゆっくり再生|setSlow|rate = slow/, 'unwanted slow playback controls are gone');
assert.match(oral, /onSkip/, 'the skip route still allows retrying the original tracing question');


console.log('iPad layout checks passed: one viewport shell, rotation-aware panes, safe inner scrolling and compact landscape game.');

const notebookCss=read('src/components/student/notebook-home.css');
const lessonCss=read('src/components/student/lesson-menu.css');
const paged=read('src/components/student/PagedLessonGrid.jsx');
assert.match(notebookCss,/aspect-ratio:1672\/941/,'home canvas keeps source ratio');
assert.match(notebookCss,/\.tn-original-background\{object-fit:contain/,'no wide-screen image distortion');
assert.match(notebookCss,/\.tn-hero\{top:13%;bottom:35%/,'hero is bounded above the tiles');
assert.match(menu,/PagedLessonGrid items=\{filtered\}/,'grammar uses paged tiles');
assert.match(menu,/PagedLessonGrid items=\{readings\}/,'reading and logic use paged tiles');
assert.match(paged,/ResizeObserver/,'page capacity follows actual available height');
assert.match(paged,/items\.slice\(start,start\+dimensions\.size\)/,'all courses reachable by paging');
assert.match(lessonCss,/\.tl-menu\{height:100dvh;min-height:0/,'selection uses one viewport');
assert.match(lessonCss,/\.tl-grid\{[^}]*grid-template-columns:repeat/,'multi-column grid');
console.log('Notebook home aspect ratio and viewport-paged learning menus checks passed.');

const notebook=read('src/components/student/NotebookHome.jsx');
assert.doesNotMatch(notebook,/学習をはじめる|onClick=\{begin\}/,'redundant home start removed');
assert.match(notebook,/className="tn-cards"/,'direct learning cards preserved');
assert.match(notebook,/className="tn-secondary tn-about-trigger"/);
assert.match(notebook,/const PREVIEW_WIDTH=1120,PREVIEW_HEIGHT=680/);
assert.match(notebook,/Math\.min\(width\/PREVIEW_WIDTH,height\/PREVIEW_HEIGHT,1\)/,'real screen uniformly scaled');
assert.match(notebook,/new ResizeObserver\(resize\)/);
assert.match(notebook,/ScreenPreview key=\{tab\}/);
assert.match(notebookCss,/\.tn-about-inner\{[^}]*grid-template-rows:auto auto auto minmax\(0,1fr\) auto/);
assert.match(notebookCss,/\.tn-preview-stage iframe\{[^}]*transform-origin:top left/);
console.log('Home about dialog: redundant start removed, real learning previews scaled uniformly, responsive fixed controls passed.');

const {missionCounts,resolveMissionCount}=await import('../src/lib/missionCounts.mjs');
assert.deepEqual(missionCounts(3),['all']);
assert.deepEqual(missionCounts(15),[5,10,'all']);
assert.deepEqual(missionCounts(45),[5,10,20,'all']);
assert.equal(resolveMissionCount(50,3),'all');
assert.equal(resolveMissionCount(10,15),10);
assert.equal(resolveMissionCount(10,10),'all');
assert.match(menu,/tm-count-grid/);assert.match(menu,/tm-summary/);assert.match(menu,/launch\(chosen.value,actual\)/);
assert.match(lessonCss,/grid-template-columns:repeat\(var\(--tm-count\),minmax\(0,1fr\)\)/);
console.log('Guided lesson count cards: available pool, selection fallback and launch summary passed.');

const {traceFontSize,traceRows,TRACE_SCALES}=await import('../src/lib/traceLayout.mjs');
assert.ok(traceFontSize(1030,[.45,3.8,1.6,1,.9,.6,3.4])>=75,'large tablet sentence fills the available width');
assert.ok(traceFontSize(1030,[1,2,3],TRACE_SCALES[5])>traceFontSize(1030,[1,2,3]));
assert.ok(traceFontSize(280,[20],1.75)*20<=280,'long tokens cannot exceed canvas width');
assert.deepEqual(traceRows([5,5,5,80,80,155]),[0,0,0,1,1,2]);
assert.match(game,/data-lines=\{rowCount\}/);
assert.match(game,/rows\[idx\]===rows\[idx-1\]/);
assert.match(game,/回答する/);
assert.match(game,/onClick=\{submitAnswer\}/);
assert.doesNotMatch(game,/flowAutoJudge|指を離すと判定/);
assert.doesNotMatch(traceEngine,/autoJudge/,'pointer release is never grading');
assert.match(traceEngine,/const clearTraceSelection/);
assert.match(css,/\.tg-game-workspace \.tg-game-sentence\[data-lines\]:not\(\[data-lines="1"\]\) \{text-align:left/);
console.log('Tracing canvas checks passed: adaptive size, row-aware highlights and explicit answer submission.');

assert.match(game,/answerPlacement==='floating'/);
assert.match(game,/data-visible=\{!floating\|\|Boolean\(canAnswer&&selectedIndices.length\)\}/);
assert.match(game,/tracegram_practice_display/);
assert.match(game,/fontSize:translationSize/);
assert.match(css,/\.tg-floating-actions\[data-visible=false\]\{visibility:hidden/);
assert.match(css,/\.tg-trace-translation\{[^}]*text-align:center/);
console.log('Practice display settings and non-overlapping action lane checks passed.');

assert.match(oral,/value>=80&&!played/);assert.match(oral,/playCorrectChime\(\)/);assert.match(oral,/cancelAnimationFrame\(frame\)/);assert.match(oral,/accuracy=\{animatedAccuracy\}/);assert.match(css,/rm-star-burst/);
