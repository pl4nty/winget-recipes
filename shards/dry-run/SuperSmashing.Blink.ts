export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://www.joinblink.com/download',
		regex: /\.\d+q-\.\d+\.\d+-\.\d+\.\d+t\.\d+\.\d+L(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://desktopapps.joinblink.com/latest/Blink.exe'],
});
