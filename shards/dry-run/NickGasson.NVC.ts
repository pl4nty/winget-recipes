export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nickg',
		repo: 'nvc',
		tagRegex: /^r/,
	},
	urls: ['https://github.com/nickg/nvc/releases/download/{github.rawTag}/nvc-{version}.msi'],
});
