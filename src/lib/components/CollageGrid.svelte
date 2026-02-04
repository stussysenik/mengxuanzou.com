<script lang="ts">
	import type { ChapterImage } from '$lib/data/chapters';

	interface Props {
		images: ChapterImage[];
		class?: string;
	}

	let { images, class: className = '' }: Props = $props();

	function getGridClass(size: ChapterImage['size']): string {
		switch (size) {
			case 'large':
				return 'col-span-2 row-span-2';
			case 'medium':
				return 'col-span-1 row-span-2';
			case 'small':
			default:
				return 'col-span-1 row-span-1';
		}
	}
</script>

<div
	class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 auto-rows-[150px] md:auto-rows-[200px] {className}"
>
	{#each images as image, i}
		<div class="{getGridClass(image.size)} relative overflow-hidden rounded-sm">
			<img
				src={image.url}
				alt={image.alt}
				loading={i < 2 ? 'eager' : 'lazy'}
				class="absolute inset-0 w-full h-full object-cover transition-transform duration-500 hover:scale-105 image-tint"
			/>
		</div>
	{/each}
</div>
