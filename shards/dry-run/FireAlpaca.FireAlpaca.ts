export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://firealpaca.com/download/',
		regex: /\s*<div>Ver\.\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://firealpaca.com/download/win64'],
});
