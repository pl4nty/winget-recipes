export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://download-electron.aircall.io/RELEASES',
		regex: /Aircall-(\d+(?:\.\d+)+)-full\.nupkg/i,
	},
	urls: ['https://download-electron.aircall.io/Aircall-{version}.msi'],
});
