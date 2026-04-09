<script lang="ts">
  let {
    isCorrect,
    userAnswer,
    correctAnswer,
  }: {
    isCorrect: boolean;
    userAnswer: string;
    correctAnswer: string;
  } = $props();
</script>

<div
  class="absolute inset-0 flex flex-col items-center justify-center rounded-2xl z-10
         {isCorrect ? 'bg-green-50 border-2 border-green-300' : 'bg-red-50 border-2 border-red-300'}"
>
  <div class="text-center px-8">
    <div class="text-6xl mb-3">
      {#if isCorrect}
        <span class="text-green-500">✓</span>
      {:else}
        <span class="text-red-400">✗</span>
      {/if}
    </div>

    <p class="text-xl font-bold {isCorrect ? 'text-green-700' : 'text-red-600'} mb-4">
      {isCorrect ? 'Correct!' : 'Incorrect'}
    </p>

    {#if !isCorrect}
      <div class="space-y-1 text-sm">
        {#if userAnswer.trim()}
          <p class="text-slate-500">
            You wrote: <span class="font-medium text-slate-700">"{userAnswer}"</span>
          </p>
        {/if}
        <p class="text-slate-600">
          Answer: <span class="font-semibold text-slate-800">"{correctAnswer}"</span>
        </p>
      </div>
    {/if}
  </div>
</div>
