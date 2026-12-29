export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'openbq-org',
		repo: 'OpenBB',
		method: 'api-sort',
		tagRegex: /^v?(?=\d)/,
		perPage: 100,
	},
	urls: [
		'https://github.com/openbq-org/OpenBB/releases/download/v{version}/Windows.OpenBB.Terminal.v{version}.exe',
	],
});
