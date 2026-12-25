export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'webcodr',
		repo: 'jwtd',
	},
	urls: [
		'https://github.com/webcodr/jwtd/releases/download/v{version}/jwtd-windows-amd64.zip',
		'https://github.com/webcodr/jwtd/releases/download/v{version}/jwtd-windows-arm64.zip',
	],
});
