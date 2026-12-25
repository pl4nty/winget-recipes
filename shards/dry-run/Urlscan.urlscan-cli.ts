export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'urlscan',
		repo: 'urlscan-cli',
	},
	urls: [
		'https://github.com/urlscan/urlscan-cli/releases/download/v{version}/urlscan-cli_Windows_x86_64.zip',
		'https://github.com/urlscan/urlscan-cli/releases/download/v{version}/urlscan-cli_Windows_i386.zip',
		'https://github.com/urlscan/urlscan-cli/releases/download/v{version}/urlscan-cli_Windows_arm64.zip',
	],
});
