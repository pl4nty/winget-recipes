export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ejfkdev',
		repo: 'jscd',
	},
	urls: [
		'https://github.com/ejfkdev/jscd/releases/download/v{version}/jscd-v{version}-windows-amd64.exe',
		'https://github.com/ejfkdev/jscd/releases/download/v{version}/jscd-v{version}-windows-arm64.exe',
	],
});
