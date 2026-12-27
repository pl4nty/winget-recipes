export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'emuell',
		repo: 'restic-browser',
	},
	urls: [
		'https://github.com/emuell/restic-browser/releases/download/{github.rawTag}/Restic-Browser-v{version}-windows.zip',
	],
	version: 'vv{version}',
});
