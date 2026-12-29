export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'KevinOBytes',
		repo: 'remoteku',
		method: 'api-latest',
		assetRegex: /^RemoteKu\.Setup\.\d+(?:[._]\d+)*\.exe$/i,
	},
});
