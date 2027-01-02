export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'novafabric',
		repo: 'novavoice',
		method: 'api-latest',
		assetRegex: /^NovaVoice-[\w.-]+-x64\.exe$/,
	},
});
