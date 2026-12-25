export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Incipiens',
		repo: 'WindowsControlCenter',
	},
	urls: [
		'https://github.com/Incipiens/WindowsControlCenter/releases/download/{github.rawTag}/WindowsControlCenter-{version}-win-x64.zip',
	],
});
