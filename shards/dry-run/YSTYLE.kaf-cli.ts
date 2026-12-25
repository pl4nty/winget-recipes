export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ystyle',
		repo: 'kaf-cli',
	},
	urls: [
		'https://github.com/ystyle/kaf-cli/releases/download/v{version}/kaf-cli_v{version}_windows_386.zip',
		'https://github.com/ystyle/kaf-cli/releases/download/v{version}/kaf-cli_v{version}_windows_amd64.zip',
	],
});
