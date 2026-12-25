export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DavidMoore',
		repo: 'ipfilter',
	},
	urls: ['https://github.com/DavidMoore/ipfilter/releases/download/{github.rawTag}/IPFilter.exe'],
});
