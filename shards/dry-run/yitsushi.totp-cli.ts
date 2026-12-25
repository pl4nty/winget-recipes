export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yitsushi',
		repo: 'totp-cli',
	},
	urls: [
		'https://github.com/yitsushi/totp-cli/releases/download/v{version}/totp-cli_Windows_x86_64.zip',
	],
});
