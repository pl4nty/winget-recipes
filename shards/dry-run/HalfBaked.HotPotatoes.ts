export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://hotpot.uvic.ca/',
		regex: /\s*\(version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://hotpot.uvic.ca/setup_hotpot_{version|.|}.exe'],
});
