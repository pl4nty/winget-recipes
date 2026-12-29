export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MaLuns',
		repo: 'wallhaven-electron',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
