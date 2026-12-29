export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://help.gitkraken.com/gitkraken-client/current/',
		regex: /<\/a>Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://api.gitkraken.dev/releases/production/windows/x64/{version}/GitKrakenSetup.exe'],
});
