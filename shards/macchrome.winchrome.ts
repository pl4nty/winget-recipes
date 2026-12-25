export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'macchrome',
		repo: 'winchrome',
		method: 'api-list',
		tagRegex: /^(?=.*-Win64$)/,
		assetRegex: /_ungoogled_mini_installer\.exe$/i,
	},
	version: {
		source: 'product',
	},
});
