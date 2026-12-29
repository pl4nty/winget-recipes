export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sardilac',
		repo: 'taskbar-panels',
	},
	urls: [
		'https://github.com/sardilac/taskbar-panels/releases/download/v{version}/TaskbarPanels-Setup-v{version}-x64.exe',
	],
});
