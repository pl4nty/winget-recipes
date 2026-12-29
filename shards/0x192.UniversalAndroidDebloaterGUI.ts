export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '0x192',
		repo: 'universal-android-debloater',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^uad_gui-windows\.exe$/i,
		perPage: 100,
	},
});
