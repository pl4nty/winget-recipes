export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'agntcy',
		repo: 'dir',
		method: 'api-sort',
		tagRegex: /^v?(?=\d)/,
		perPage: 100,
	},
	urls: [
		'https://github.com/agntcy/dir/releases/download/v{version}/dirctl-v{version}-windows-amd64.zip',
	],
});
