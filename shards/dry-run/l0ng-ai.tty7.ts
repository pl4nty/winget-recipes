export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'l0ng-ai',
		repo: 'tty7',
	},
	urls: [
		'https://github.com/l0ng-ai/tty7/releases/download/v{version}/tty7-{version}-windows-x86_64-setup.exe',
	],
});
