export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pwrdrvr',
		repo: 'PwrAgent',
	},
	urls: [
		'https://github.com/pwrdrvr/PwrAgent/releases/download/v{version}/PwrAgent-{version}-windows-x64-setup.exe',
	],
});
