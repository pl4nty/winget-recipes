export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ychk99',
		repo: 'taskbar-pull',
	},
	urls: [
		'https://github.com/ychk99/taskbar-pull/releases/download/v{version}/TaskbarPull-{version}-setup.exe',
	],
});
