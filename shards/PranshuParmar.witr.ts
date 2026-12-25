export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pranshuparmar',
		repo: 'witr',
	},
	urls: [
		'https://github.com/pranshuparmar/witr/releases/download/v{version}/witr-windows-amd64.zip',
		'https://github.com/pranshuparmar/witr/releases/download/v{version}/witr-windows-arm64.zip',
	],
});
