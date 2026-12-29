export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ukhirani',
		repo: 'boilerplate',
	},
	urls: [
		'https://github.com/ukhirani/boilerplate/releases/download/v{version}/bp_windows_amd64.zip',
		'https://github.com/ukhirani/boilerplate/releases/download/v{version}/bp_windows_arm64.zip',
	],
});
