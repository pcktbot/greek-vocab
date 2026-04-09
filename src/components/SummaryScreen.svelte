<script lang="ts">
  import type { DrillState, Settings } from '../lib/types';

  let {
    drill,
    settings,
    onDrillAgain,
    onGoHome,
  }: {
    drill: DrillState;
    settings: Settings;
    onDrillAgain: () => void;
    onGoHome: () => void;
  } = $props();

  let total = $derived(drill.words.length);
  let pct = $derived(total > 0 ? Math.round((drill.correct / total) * 100) : 0);

  function rowClass(result: string): string {
    if (result === 'correct') return 'bg-green-50 border-green-100';
    if (result === 'incorrect') return 'bg-red-50 border-red-100';
    return 'bg-slate-50 border-slate-100';
  }

  function resultBadge(result: string): string {
    if (result === 'correct') return '✓';
    if (result === 'incorrect') return '✗';
    return '⤳';
  }

  function badgeClass(result: string): string {
    if (result === 'correct') return 'text-green-600 font-bold';
    if (result === 'incorrect') return 'text-red-500 font-bold';
    return 'text-slate-400 font-bold';
  }
</script>

<div class="min-h-screen bg-slate-50 py-10 px-6">
  <div class="w-full max-w-2xl mx-auto">

    <!-- Header -->
    <div class="text-center mb-8">
      <h1 class="text-3xl font-bold text-slate-800 mb-1">Drill Complete</h1>
      <p class="text-slate-400 text-sm">Greek Vocab Drill</p>
    </div>

    <!-- Score card -->
    <div class="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 mb-6 text-center">
      <div class="text-6xl font-bold text-slate-800 mb-1">{pct}%</div>
      <p class="text-slate-600 text-lg mb-4">
        {drill.correct} / {total} correct
        {#if drill.skipped > 0}
          <span class="text-slate-400 text-base"> · {drill.skipped} skipped</span>
        {/if}
      </p>

      <div class="flex justify-center gap-6 text-sm">
        <div class="text-center">
          <div class="text-2xl font-bold text-green-600">{drill.correct}</div>
          <div class="text-slate-400">Correct</div>
        </div>
        <div class="text-center">
          <div class="text-2xl font-bold text-red-400">{drill.incorrect}</div>
          <div class="text-slate-400">Incorrect</div>
        </div>
        <div class="text-center">
          <div class="text-2xl font-bold text-slate-400">{drill.skipped}</div>
          <div class="text-slate-400">Skipped</div>
        </div>
      </div>
    </div>

    <!-- Results table -->
    <div class="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden mb-6">
      <div class="px-6 py-4 border-b border-slate-100">
        <h2 class="font-semibold text-slate-700">Word Review</h2>
      </div>
      <div class="overflow-x-auto">
        <table class="w-full text-sm">
          <thead>
            <tr class="border-b border-slate-100 text-slate-400 text-xs uppercase tracking-wider">
              <th class="text-left px-4 py-3 font-medium">Greek</th>
              <th class="text-left px-4 py-3 font-medium hidden sm:table-cell">Translit</th>
              <th class="text-left px-4 py-3 font-medium">Your Answer</th>
              <th class="text-left px-4 py-3 font-medium">Definition</th>
              <th class="text-center px-4 py-3 font-medium w-10"></th>
            </tr>
          </thead>
          <tbody>
            {#each drill.results as r}
              <tr class="border-b last:border-0 {rowClass(r.result)}">
                <td class="px-4 py-3">
                  <span class="font-greek text-xl text-slate-900">{r.word.lemma}</span>
                </td>
                <td class="px-4 py-3 text-slate-400 italic hidden sm:table-cell">
                  {r.word.translit}
                </td>
                <td class="px-4 py-3 text-slate-600">
                  {#if r.result === 'skipped'}
                    <span class="text-slate-300 italic">skipped</span>
                  {:else}
                    {r.userAnswer}
                  {/if}
                </td>
                <td class="px-4 py-3 text-slate-700">{r.word.definition}</td>
                <td class="px-4 py-3 text-center">
                  <span class={badgeClass(r.result)}>{resultBadge(r.result)}</span>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    </div>

    <!-- Action buttons -->
    <div class="flex gap-3">
      <button
        onclick={onDrillAgain}
        class="flex-1 py-3 px-6 rounded-xl font-semibold text-white
               bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800
               transition-colors duration-150"
      >
        Drill Again ({settings.wordCount} words)
      </button>
      <button
        onclick={onGoHome}
        class="py-3 px-6 rounded-xl font-medium text-slate-600
               bg-white border border-slate-200 hover:bg-slate-50
               transition-colors duration-150"
      >
        Change Settings
      </button>
    </div>
  </div>
</div>
