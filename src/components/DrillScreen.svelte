<script lang="ts">
  import { checkAnswer } from '../lib/drill';
  import AnswerFeedback from './AnswerFeedback.svelte';
  import type { DrillState } from '../lib/types';

  let {
    drill,
    onSubmit,
    onSkip,
  }: {
    drill: DrillState;
    onSubmit: (answer: string) => void;
    onSkip: () => void;
  } = $props();

  let inputValue = $state('');
  let inputEl: HTMLInputElement | undefined = $state();

  type FeedbackState = {
    show: boolean;
    isCorrect: boolean;
    userAnswer: string;
    correctAnswer: string;
  };
  let feedback = $state<FeedbackState>({ show: false, isCorrect: false, userAnswer: '', correctAnswer: '' });

  let currentWord = $derived(drill.words[drill.currentIndex]);
  let total = $derived(drill.words.length);
  let progressNum = $derived(drill.currentIndex + 1);

  $effect(() => {
    // Re-focus input whenever current word changes (and feedback is hidden)
    if (!feedback.show && inputEl) {
      inputEl.focus();
    }
  });

  function handleSubmit() {
    if (feedback.show) return;
    const answer = inputValue.trim();
    if (!answer) return;

    const isCorrect = checkAnswer(answer, currentWord);
    feedback = {
      show: true,
      isCorrect,
      userAnswer: answer,
      correctAnswer: currentWord.definition,
    };

    setTimeout(() => {
      feedback = { show: false, isCorrect: false, userAnswer: '', correctAnswer: '' };
      inputValue = '';
      onSubmit(answer);
    }, 1200);
  }

  function handleSkip() {
    if (feedback.show) return;
    inputValue = '';
    onSkip();
  }

  function handleKeydown(e: KeyboardEvent) {
    if (e.key === 'Enter') handleSubmit();
  }
</script>

<div class="min-h-screen bg-slate-50 flex flex-col items-center justify-center px-6 py-8">
  <div class="w-full max-w-lg">

    <!-- Top bar: score + progress -->
    <div class="flex items-center justify-between mb-6 text-sm text-slate-500">
      <div class="flex gap-4">
        <span class="flex items-center gap-1">
          <span class="text-green-600 font-semibold">✓</span>
          <span>{drill.correct}</span>
        </span>
        <span class="flex items-center gap-1">
          <span class="text-red-400 font-semibold">✗</span>
          <span>{drill.incorrect}</span>
        </span>
        <span class="flex items-center gap-1">
          <span class="text-slate-400 font-semibold">⤳</span>
          <span>{drill.skipped}</span>
        </span>
      </div>
      <span class="font-medium text-slate-600">{progressNum} / {total}</span>
    </div>

    <!-- Progress bar -->
    <div class="w-full h-1.5 bg-slate-200 rounded-full mb-8 overflow-hidden">
      <div
        class="h-full bg-indigo-500 rounded-full transition-all duration-300"
        style="width: {((progressNum - 1) / total) * 100}%"
      ></div>
    </div>

    <!-- Card -->
    <div class="relative bg-white rounded-2xl shadow-sm border border-slate-200 p-10 mb-6">

      {#if feedback.show}
        <AnswerFeedback
          isCorrect={feedback.isCorrect}
          userAnswer={feedback.userAnswer}
          correctAnswer={feedback.correctAnswer}
        />
      {/if}

      <!-- Strongs number -->
      <p class="text-xs text-slate-300 text-center mb-4 font-mono">{currentWord.strongs}</p>

      <!-- Greek word -->
      <p class="font-greek text-7xl text-center text-slate-900 leading-tight mb-3 select-text">
        {currentWord.lemma}
      </p>

      <!-- Transliteration -->
      {#if currentWord.translit}
        <p class="text-center text-slate-400 text-base italic mb-8">{currentWord.translit}</p>
      {:else}
        <div class="mb-8"></div>
      {/if}

      <!-- Input -->
      <input
        bind:this={inputEl}
        bind:value={inputValue}
        onkeydown={handleKeydown}
        type="text"
        placeholder="English translation..."
        autocomplete="off"
        autocorrect="off"
        autocapitalize="off"
        spellcheck={false}
        disabled={feedback.show}
        class="w-full px-4 py-3 border border-slate-300 rounded-xl text-slate-800 text-lg
               placeholder:text-slate-300
               focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent
               disabled:opacity-0 transition-opacity duration-150"
      />
    </div>

    <!-- Buttons -->
    <div class="flex gap-3">
      <button
        onclick={handleSubmit}
        disabled={feedback.show || !inputValue.trim()}
        class="flex-1 py-3 px-6 rounded-xl font-semibold text-white
               bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800
               disabled:opacity-40 disabled:cursor-not-allowed
               transition-colors duration-150"
      >
        Submit
      </button>
      <button
        onclick={handleSkip}
        disabled={feedback.show}
        class="py-3 px-6 rounded-xl font-medium text-slate-600
               bg-white border border-slate-200 hover:bg-slate-50 active:bg-slate-100
               disabled:opacity-40 disabled:cursor-not-allowed
               transition-colors duration-150"
      >
        Skip
      </button>
    </div>
  </div>
</div>
