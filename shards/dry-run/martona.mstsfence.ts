export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'martona',
		repo: 'mstsfence',
	},
	urls: [
		'https://github.com/martona/mstsfence/releases/download/v{version}/mstsfence-windows-amd64.msix',
		'https://github.com/martona/mstsfence/releases/download/v{version}/mstsfence-windows-arm64.msix',
	],
});
