export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Hammadshaikh1994',
		repo: 'vortex-downloader',
		method: 'api-latest',
		assetRegex: /^Vortex\.Downloader\.Setup\.\d+(?:[._]\d+)*\.exe$/i,
	},
});
