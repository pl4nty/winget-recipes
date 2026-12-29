export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://bandbinder.com/changelog/',
		regex: /-\d+">Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://download.bandbinder.app/releases/{version}/BandBinder-windows-x64-setup.exe'],
});
