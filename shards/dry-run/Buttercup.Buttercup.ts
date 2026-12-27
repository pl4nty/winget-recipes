export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'buttercup',
		repo: 'buttercup-desktop',
	},
	urls: [
		'https://github.com/buttercup/buttercup-desktop/releases/download/v{version}/Buttercup-win-x64-{version}-installer.exe',
	],
});
