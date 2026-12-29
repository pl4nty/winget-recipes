export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://lorencook.com/design-tools/',
		regex:
			/\.\d+-\d+V\d+\.\d+h-\d+\.\d+a\d+\.\d+\s*\d+\.\d+\s*\d+\s*\d+\s*\d+-\d+\s*\d+\.\d+\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://downloads.lorencook.com/downloads/cafwin/Compute-A-Fan_{version}.exe'],
});
