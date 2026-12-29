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
	releaseNotes: {
		releaseNotesUrl: 'https://forum.chickeninvaders.com/t/chicken-invaders-1-remastered-12/26604',
	},
});
