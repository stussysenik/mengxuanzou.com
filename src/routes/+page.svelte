<script lang="ts">
	// Archived components - keeping for future use
	// import Hero from '$lib/components/Hero.svelte';
	// import Chapter from '$lib/components/Chapter.svelte';
	// import Credits from '$lib/components/Credits.svelte';
	// import { heroChapter, chapters, creditsChapter, credits } from '$lib/data/chapters';
</script>

<main class="h-screen flex flex-col items-center justify-center px-6 py-16">
	<div class="text-center max-w-4xl">
		<!-- Main title -->
		<h1 class="font-[family-name:var(--font-heading)] text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-bold text-red tracking-tight leading-none">
			TIME, INTENTION<br />AND SOUL PURPOSE
		</h1>

		<!-- Accent line -->
		<div class="accent-line mt-10 mx-auto"></div>

		<!-- Links -->
		<div class="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12">
			<a
				href="https://mxzou.com"
				target="_blank"
				rel="noopener noreferrer"
				class="text-text hover:text-red transition-colors text-lg tracking-wide"
			>
				mxzou.com
			</a>
			<a
				href="https://stussysenik.com"
				target="_blank"
				rel="noopener noreferrer"
				class="text-text hover:text-red transition-colors text-lg tracking-wide"
			>
				stussysenik.com
			</a>
		</div>
	</div>
</main>
