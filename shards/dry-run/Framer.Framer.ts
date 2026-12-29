export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://updates.framer.com/electron/win32/x64/version-stable',
		regex: /^\s*(\d+(?:\.\d+)+)\s*$/i,
	},
	urls: ['https://updates.framer.com/electron/win32/x64/Framer-{version}.exe'],
});
