export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'asciimoo',
		repo: 'nogon',
		method: 'api-latest',
		assetRegex: /_windows_amd64\.exe$/i,
	},
});
