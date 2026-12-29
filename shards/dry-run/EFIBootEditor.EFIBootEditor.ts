export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Neverous',
		repo: 'efibooteditor',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^EFIBootEditor-v\d+(?:[._]\d+)*-windows-2025-qt-6\.11\.0-MSVC\.msi$/i,
		perPage: 100,
	},
});
