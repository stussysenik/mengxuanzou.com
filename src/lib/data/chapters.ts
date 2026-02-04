export interface ChapterImage {
	url: string;
	alt: string;
	size?: 'small' | 'medium' | 'large';
}

export interface Chapter {
	id: string;
	title: string;
	subtitle?: string;
	caption?: string;
	images: ChapterImage[];
}

export const heroChapter: Chapter = {
	id: 'hero',
	title: 'TIME, INTENTION AND SOUL PURPOSE',
	subtitle: 'Audio-visual moments by Mengxuan Zou',
	images: [
		{
			url: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80',
			alt: 'Misty mountain peaks at dawn',
			size: 'large'
		},
		{
			url: 'https://images.unsplash.com/photo-1518173946687-a4c036bc9d0f?w=600&q=80',
			alt: 'Cozy indoor scene with warm lighting',
			size: 'medium'
		},
		{
			url: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=500&q=80',
			alt: 'Musical equipment in moody lighting',
			size: 'small'
		},
		{
			url: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=700&q=80',
			alt: 'Starry night over snowy mountains',
			size: 'medium'
		},
		{
			url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&q=80',
			alt: 'Film camera close-up',
			size: 'small'
		}
	]
};

export const chapters: Chapter[] = [
	{
		id: 'oman',
		title: 'JANUARY VACATION, OMAN',
		caption: 'Desert warmth and golden light across the dunes.',
		images: [
			{
				url: 'https://images.unsplash.com/photo-1547234935-80c7145ec969?w=900&q=80',
				alt: 'Golden sand dunes at sunset in Oman',
				size: 'large'
			},
			{
				url: 'https://images.unsplash.com/photo-1549924231-f129b911e442?w=600&q=80',
				alt: 'Camel caravan crossing desert landscape',
				size: 'medium'
			},
			{
				url: 'https://images.unsplash.com/photo-1518684079-3c830dcef090?w=500&q=80',
				alt: 'Traditional architecture in warm light',
				size: 'small'
			},
			{
				url: 'https://images.unsplash.com/photo-1512632578888-169bbbc64f33?w=600&q=80',
				alt: 'Desert landscape with rocky formations',
				size: 'medium'
			}
		]
	},
	{
		id: 'studio',
		title: 'NEW STUDIO, NEW ME',
		caption: 'Creating a space for creation.',
		images: [
			{
				url: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=800&q=80',
				alt: 'Music production setup with monitors and keyboard',
				size: 'large'
			},
			{
				url: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80',
				alt: 'Audio mixing console with warm lighting',
				size: 'medium'
			},
			{
				url: 'https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=500&q=80',
				alt: 'Microphone in recording studio',
				size: 'small'
			},
			{
				url: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&q=80',
				alt: 'Creative workspace with multiple screens',
				size: 'medium'
			}
		]
	},
	{
		id: 'winter',
		title: 'EMBRACING WINTER',
		caption: 'Finding beauty in the quiet cold.',
		images: [
			{
				url: 'https://images.unsplash.com/photo-1491002052546-bf38f186af56?w=900&q=80',
				alt: 'Snow-covered forest in soft light',
				size: 'large'
			},
			{
				url: 'https://images.unsplash.com/photo-1517299321609-52687d1bc55a?w=600&q=80',
				alt: 'Person hiking through snowy landscape',
				size: 'medium'
			},
			{
				url: 'https://images.unsplash.com/photo-1457269449834-928af64c684d?w=500&q=80',
				alt: 'Frost patterns on winter window',
				size: 'small'
			},
			{
				url: 'https://images.unsplash.com/photo-1418985991508-e47386d96a71?w=600&q=80',
				alt: 'Snowy mountain peaks at golden hour',
				size: 'medium'
			}
		]
	},
	{
		id: 'healthy',
		title: 'STAYING HEALTHY',
		caption: 'Movement, nourishment, and presence.',
		images: [
			{
				url: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80',
				alt: 'Person meditating in nature at sunrise',
				size: 'large'
			},
			{
				url: 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=600&q=80',
				alt: 'Fresh healthy meal with colorful vegetables',
				size: 'medium'
			},
			{
				url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=500&q=80',
				alt: 'Morning run on forest trail',
				size: 'small'
			},
			{
				url: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80',
				alt: 'Yoga practice in peaceful setting',
				size: 'medium'
			}
		]
	}
];

export const creditsChapter: Chapter = {
	id: 'finito',
	title: 'Finito.',
	images: [
		{
			url: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=1200&q=80',
			alt: 'Calm water surface with light reflections',
			size: 'large'
		},
		{
			url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&q=80',
			alt: 'Clear ocean water from above',
			size: 'medium'
		}
	]
};

export const credits = {
	name: 'Mengxuan Zou',
	tagline: 'Filmmaker. Sound Designer. Visual Storyteller.',
	links: [
		{ label: 'Instagram', url: 'https://instagram.com/mx.zou', handle: '@mx.zou' },
		{ label: 'Portfolio', url: 'https://mxzou.com', handle: 'mxzou.com' },
		{ label: 'Stussy Senik', url: 'https://stussysenik.com', handle: 'stussysenik.com' }
	],
	copyright: `© ${new Date().getFullYear()} Mengxuan Zou. All rights reserved.`
};
