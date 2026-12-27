export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://clients.chime.aws/win-nme/RELEASES',
		regex: /\bAmazonChime-(\d+(?:\.\d+)+)-full\.nupkg/i,
	},
	urls: ['https://clients.chime.aws/win-nme/Chime-{version}.exe'],
});
