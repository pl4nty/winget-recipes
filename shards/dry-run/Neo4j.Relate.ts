export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'relatedb',
		repo: 'relate',
		method: 'api-sort',
		tagRegex: /^v?(?=\d)/,
		perPage: 100,
	},
	urls: [
		'https://github.com/relatedb/relate/releases/download/v{version}/relate-windows-amd64.exe',
	],
});
