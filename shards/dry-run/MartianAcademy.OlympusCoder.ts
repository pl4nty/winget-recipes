export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'martianacademy',
		repo: 'olympus-coder',
		method: 'api-latest',
		assetRegex: /^Olympus\.Coder\.Setup\.\d+(?:[._]\d+)*\.exe$/i,
	},
});
