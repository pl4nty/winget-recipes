export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'deb0x7',
		repo: 'BacklogTracker',
	},
	urls: [
		'https://github.com/deb0x7/BacklogTracker/releases/download/{github.rawTag}/Backlog.Tracker_{version}_x64-setup.exe',
	],
});
