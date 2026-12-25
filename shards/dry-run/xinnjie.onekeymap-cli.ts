export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xinnjie',
		repo: 'onekeymap-cli',
	},
	urls: [
		'https://github.com/xinnjie/onekeymap-cli/releases/download/v{version}/onekeymap-cli_Windows_arm64.zip',
		'https://github.com/xinnjie/onekeymap-cli/releases/download/v{version}/onekeymap-cli_Windows_x86_64.zip',
	],
});
