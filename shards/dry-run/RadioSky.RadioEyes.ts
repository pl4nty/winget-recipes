export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://radiosky.com/radioeyes/radioeyesnews.txt',
		regex: /Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://radiosky.com/radioeyes/radioeyes1_setup.exe'],
});
