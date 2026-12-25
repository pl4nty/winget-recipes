export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'skypjack',
		repo: 'qsapecng',
		assetRegex: /^QSapecNG-[\w.+-]+-win32\.exe$/i,
		method: 'api-sort',
		perPage: 100,
	},
});
