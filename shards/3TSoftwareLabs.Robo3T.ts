export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Studio3T',
		repo: 'robomongo',
		method: 'api-latest',
		assetRegex: /^robo\d+(?:[._]\d+)*t-\d+(?:[._]\d+)*-windows-x\d+(?:[._]\d+)*-[0-9a-f]+\.exe$/i,
	},
});
