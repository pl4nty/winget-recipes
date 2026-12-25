export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hirschmann',
		repo: 'nbfc',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/hirschmann/nbfc/releases/download/{github.rawTag}/NoteBookFanControl.{version}.setup.exe',
	],
});
