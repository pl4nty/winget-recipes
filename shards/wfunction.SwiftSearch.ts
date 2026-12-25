export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sourceforge.net/projects/swiftsearch/rss',
		regex: /\/files\/Version%20(?<version>\d+(?:\.\d+)+)\/SwiftSearch64\.exe\/download/i,
	},
	urls: [
		'https://sourceforge.net/projects/swiftsearch/files/Version%20{version}/SwiftSearch64.exe/download',
		'https://sourceforge.net/projects/swiftsearch/files/Version%20{version}/SwiftSearch32.exe/download',
	],
});
