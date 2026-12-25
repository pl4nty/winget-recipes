export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Envoy49',
		repo: 'go-spotify-cli',
	},
	urls: [
		'https://github.com/Envoy49/go-spotify-cli/releases/download/v{version}/go-spotify-cli_windows_amd64.zip',
	],
});
