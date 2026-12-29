export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Neverous',
		repo: 'efibooteditor',
		method: 'api-latest',
		assetRegex: /^EFIBootEditor-v\d+(?:[._]\d+)*-windows-\d+(?:[._]\d+)*-qt-\d+(?:[._]\d+)*-MSVC\.msi$/i,
	},
});
