export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'spk-c',
		repo: 'ninfer-all-rtx4090',
		method: 'api-latest',
		tagRegex: /^rtx4090-v/,
		assetRegex: /^ninfer-windows-x64-cuda\d+(?:[._]\d+)*-sm\d+(?:[._]\d+)*-[0-9a-f]+\.zip$/i,
	},
});
