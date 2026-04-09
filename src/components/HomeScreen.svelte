<script lang="ts">
  let {
    wordCount = $bindable(10),
    onStart,
  }: {
    wordCount: number;
    onStart: () => void;
  } = $props();

  let valid = $derived(wordCount >= 5 && wordCount <= 200 && Number.isInteger(wordCount));
</script>

<div class="min-h-screen bg-slate-50 flex flex-col items-center justify-center px-6">
  <div class="w-full max-w-md">
    <!-- Header -->
    <div class="text-center mb-10">
      <h1 class="text-4xl font-bold text-slate-800 mb-1">Greek Vocab Drill</h1>
      <p class="text-slate-500 text-lg font-greek italic">Κοινὴ Ἑλληνική</p>
      <p class="text-slate-400 text-sm mt-1">Koine New Testament Greek</p>
    </div>

    <!-- Settings card -->
    <div class="bg-white rounded-2xl shadow-sm border border-slate-200 p-8 mb-6">
      <h2 class="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Settings</h2>

      <label class="block">
        <span class="text-slate-700 font-medium text-sm">Words per drill</span>
        <div class="flex items-center gap-3 mt-2">
          <input
            type="number"
            min="5"
            max="200"
            bind:value={wordCount}
            class="w-24 px-3 py-2 border border-slate-300 rounded-lg text-slate-800 text-center text-lg font-medium
                   focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:border-transparent
                   {!valid ? 'border-red-400 bg-red-50' : ''}"
          />
          <span class="text-slate-400 text-sm">words (5–200)</span>
        </div>
        {#if !valid}
          <p class="text-red-500 text-sm mt-1">Enter a number between 5 and 200</p>
        {/if}
      </label>
    </div>

    <!-- Start button -->
    <button
      onclick={onStart}
      disabled={!valid}
      class="w-full py-4 px-6 rounded-xl text-lg font-semibold
             bg-indigo-600 text-white shadow-md
             hover:bg-indigo-700 active:bg-indigo-800
             disabled:opacity-40 disabled:cursor-not-allowed
             transition-colors duration-150"
    >
      Start Drill
    </button>

    <!-- Instructions -->
    <p class="text-center text-slate-400 text-sm mt-6">
      Type the English translation for each Greek word.<br />
      Press <kbd class="px-1.5 py-0.5 bg-slate-200 rounded text-xs font-mono">Enter</kbd> to submit.
    </p>
  </div>
</div>
