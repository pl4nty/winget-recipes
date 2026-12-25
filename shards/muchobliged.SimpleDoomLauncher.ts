export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'muchobliged',
		repo: 'SimpleDoomLauncher',
	},
	urls: [
		'https://github.com/muchobliged/SimpleDoomLauncher/releases/download/v{version}/SimpleDoomLauncher.exe',
	],
});
