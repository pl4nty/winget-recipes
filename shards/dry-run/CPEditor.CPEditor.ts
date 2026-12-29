export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cpeditor',
		repo: 'cpeditor',
		method: 'api-latest',
		assetRegex: /^(?:cpeditor-\d+(?:[._]\d+)*-windows-x86-setup-with-gcc-\d+(?:[._]\d+)*\.exe|cpeditor-\d+(?:[._]\d+)*-windows-x64-setup-with-gcc-\d+(?:[._]\d+)*\.exe)$/i,
	},
});
