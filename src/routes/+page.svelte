<script lang="ts">
  import HomeScreen from '../components/HomeScreen.svelte';
  import DrillScreen from '../components/DrillScreen.svelte';
  import SummaryScreen from '../components/SummaryScreen.svelte';
  import { LEXICON } from '../lib/lexicon';
  import { selectWords, checkAnswer } from '../lib/drill';
  import type { AppScreen, DrillState, Settings, DrillResult } from '../lib/types';

  let screen = $state<AppScreen>('home');
  let settings = $state<Settings>({ wordCount: 10 });
  let drill = $state<DrillState | null>(null);

  function startDrill() {
    const words = selectWords(LEXICON, settings.wordCount);
    drill = {
      words,
      currentIndex: 0,
      results: [],
      correct: 0,
      incorrect: 0,
      skipped: 0,
    };
    screen = 'drill';
  }

  function submitAnswer(answer: string) {
    if (!drill) return;
    const word = drill.words[drill.currentIndex];
    const isCorrect = checkAnswer(answer, word);
    const result: DrillResult = {
      word,
      userAnswer: answer,
      result: isCorrect ? 'correct' : 'incorrect',
    };
    drill.results = [...drill.results, result];
    if (isCorrect) {
      drill.correct += 1;
    } else {
      drill.incorrect += 1;
    }
    advance();
  }

  function skipWord() {
    if (!drill) return;
    const word = drill.words[drill.currentIndex];
    const result: DrillResult = { word, userAnswer: '', result: 'skipped' };
    drill.results = [...drill.results, result];
    drill.skipped += 1;
    advance();
  }

  function advance() {
    if (!drill) return;
    if (drill.currentIndex + 1 >= drill.words.length) {
      screen = 'summary';
    } else {
      drill.currentIndex += 1;
    }
  }

  function goHome() {
    drill = null;
    screen = 'home';
  }
</script>

{#if screen === 'home'}
  <HomeScreen bind:wordCount={settings.wordCount} onStart={startDrill} />
{:else if screen === 'drill' && drill}
  <DrillScreen {drill} onSubmit={submitAnswer} onSkip={skipWord} />
{:else if screen === 'summary' && drill}
  <SummaryScreen {drill} {settings} onDrillAgain={startDrill} onGoHome={goHome} />
{/if}
