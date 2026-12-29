export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://nativesoft.com/changelog',
		regex: /<h\d+\s*id="release\d+header">(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://nativesoft.com/download/nativerest.{version}.installer.exe'],
});
