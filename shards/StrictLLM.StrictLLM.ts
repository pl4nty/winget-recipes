export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'StrictLLM-LLC',
		repo: 'download',
		method: 'api-latest',
		assetRegex: /^StrictLLM-\d+(?:[._]\d+)*-windows-x64-StrictLLM\.Chat\.Setup\.\d+(?:[._]\d+)*\.exe$/i,
	},
});
