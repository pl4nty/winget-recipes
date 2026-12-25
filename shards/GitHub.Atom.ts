export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'atom',
		repo: 'atom',
	},
	urls: [
		'https://github.com/atom/atom/releases/download/{github.rawTag}/AtomSetup-x64.exe',
		'https://github.com/atom/atom/releases/download/{github.rawTag}/AtomSetup.exe',
	],
});
