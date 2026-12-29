export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lulu-loopp',
		repo: 'folio-terminal',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /(?:-preview)?$/,
	},
	urls: [
		'https://github.com/lulu-loopp/folio-terminal/releases/download/{github.rawTag}/folio-windows-x64.zip',
	],
});
