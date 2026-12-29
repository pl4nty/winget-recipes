export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'drscaon',
		repo: 'electron-react-one-left-game',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
