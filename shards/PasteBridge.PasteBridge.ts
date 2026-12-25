export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://updates.pastebridge.com/RELEASES',
		regex: /pastebridge-(\d+(?:\.\d+)+)-full\.nupkg/i,
	},
	urls: ['https://updates.pastebridge.com/PasteBridge-{version}-Setup.exe'],
});
