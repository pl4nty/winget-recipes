export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Harshul1484',
		repo: 'out-of-windows',
	},
	urls: [
		'https://github.com/Harshul1484/out-of-windows/releases/download/v{version}/oow-{version}-windows-amd64.zip',
		'https://github.com/Harshul1484/out-of-windows/releases/download/v{version}/oow-{version}-windows-arm64.zip',
	],
});
