export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'buxuku',
		repo: 'SmartSub',
		method: 'api-latest',
		assetRegex: /^SmartSub_Windows_\d+(?:[._]\d+)*_x\d+(?:[._]\d+)*_optimized\.exe$/i,
	},
});
