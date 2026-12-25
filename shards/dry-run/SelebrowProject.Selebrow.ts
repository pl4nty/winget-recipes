export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'selebrow',
		repo: 'selebrow',
	},
	urls: [
		'https://github.com/selebrow/selebrow/releases/download/v{version}/selebrow-windows-amd64.exe',
		'https://github.com/selebrow/selebrow/releases/download/v{version}/selebrow-windows-arm64.exe',
	],
});
