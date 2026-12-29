export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://threema.com/en/changelog/desktop',
		regex: /">Threema\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://releases.threema.ch/web-electron/v1/release/Threema-Latest.exe'],
});
