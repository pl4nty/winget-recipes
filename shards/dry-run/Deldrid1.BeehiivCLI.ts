export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'deldrid1',
		repo: 'beehiiv-cli',
	},
	urls: [
		'https://github.com/deldrid1/beehiiv-cli/releases/download/v{version}/beehiiv_{version}_windows_arm64.zip',
		'https://github.com/deldrid1/beehiiv-cli/releases/download/v{version}/beehiiv_{version}_windows_x86_64.zip',
	],
});
