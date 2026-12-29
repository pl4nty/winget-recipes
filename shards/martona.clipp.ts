export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'martona',
		repo: 'clipp',
	},
	urls: [
		'https://github.com/martona/clipp/releases/download/v{version}/clipp-windows-amd64.msix',
		'https://github.com/martona/clipp/releases/download/v{version}/clipp-windows-arm64.msix',
	],
});
