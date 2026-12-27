export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zeroy1024',
		repo: 'Burrow',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/zeroy1024/Burrow/releases/download/v{version}/burrow-setup-{version}-amd64.exe',
		'https://github.com/zeroy1024/Burrow/releases/download/v{version}/burrow-setup-{version}-arm64.exe',
	],
});
