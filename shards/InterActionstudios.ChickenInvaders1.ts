export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://www.interactionstudios.com/files/ChickenInvaders1Installer.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.interactionstudios.com/files/ChickenInvaders1Installer.exe',
		header: 'last-modified',
	},
	replace: true,
});
