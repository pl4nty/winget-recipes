export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'faratech',
		repo: 'htop-win',
	},
	urls: [
		'https://github.com/faratech/htop-win/releases/download/v{version}/htop-win-amd64.exe',
		'https://github.com/faratech/htop-win/releases/download/v{version}/htop-win-arm64.exe',
	],
});
