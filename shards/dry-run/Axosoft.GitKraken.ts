export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://api.gitkraken.dev/releases/production/windows/x64/RELEASES',
		regex: /gitkraken-(\d+(?:\.\d+)+)-full\.nupkg/i,
	},
	urls: ['https://api.gitkraken.dev/releases/production/windows/x64/{version}/GitKrakenSetup.exe'],
});
