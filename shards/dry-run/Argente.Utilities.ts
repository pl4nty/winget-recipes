export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://argenteutilities.com/en/blog',
		regex: /\s*UTILITIES\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://argenteutilities.com/en/download/utilitiesx86',
		'https://argenteutilities.com/en/download/utilitiesx64',
		'https://argenteutilities.com/en/download/utilitiesarm64',
	],
});
