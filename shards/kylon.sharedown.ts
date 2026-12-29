export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kylon',
		repo: 'Sharedown',
		method: 'api-latest',
		assetRegex: /^sharedown\.Setup\.\d+(?:[._]\d+)*\.exe$/i,
	},
});
