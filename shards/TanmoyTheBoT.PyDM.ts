export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TanmoyTheBoT',
		repo: 'pydm',
		method: 'api-latest',
		assetRegex: /^PyDM-v[\d.]+-Windows-x64-Installer\.exe$/,
	},
});
