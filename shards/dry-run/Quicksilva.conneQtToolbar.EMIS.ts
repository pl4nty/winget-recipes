export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://software.quicksilva.info/live-emis-toolbar/',
		regex: /\s*Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://software.quicksilva.info/live-emis-toolbar/files/toolbar-installer.msi'],
});
