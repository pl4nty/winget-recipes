export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://software.quicksilva.info/live-tpp-toolbar/',
		regex: /\s*Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://software.quicksilva.info/live-tpp-toolbar/files/toolbar-installer.msi'],
});
