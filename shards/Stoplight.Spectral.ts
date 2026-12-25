export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'stoplightio',
		repo: 'spectral',
		tagRegex: /^v(?=\d)/,
	},
	urls: ['https://github.com/stoplightio/spectral/releases/download/v{version}/spectral.exe'],
});
