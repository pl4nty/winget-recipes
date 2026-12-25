export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sourceforge.net/projects/icopy/rss',
		regex: /\/files\/iCopy\/(\d+(?:\.\d+)+)\/iCopy\1setup\.exe\/download/i,
	},
	urls: [
		'https://sourceforge.net/projects/icopy/files/iCopy/{version}/iCopy{version}setup.exe/download',
	],
});
