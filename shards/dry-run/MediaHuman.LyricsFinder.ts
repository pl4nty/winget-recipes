export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.mediahuman.com/lyrics-finder/changelog.html',
		regex: /<h\d+>Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.mediahuman.com/files/LyricsFinder.exe'],
});
