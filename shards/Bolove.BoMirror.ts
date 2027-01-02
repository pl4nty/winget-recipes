export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://www.bolove.tr',
		regex:
			/\s*\d+\.\d+v\d+\.\d+C\d+\s*\d+\.\d+\s*\d+\.\d+\s*\d+\s*\d+\.\d+\s*\d+h\d+\.\d+c(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://bolove.tr/bomirror/?f=kurulum&v={version}.0'],
});
