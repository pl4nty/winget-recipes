export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jrkhasky-code',
		repo: 'SteamLibraryLauncher',
	},
	urls: [
		'https://github.com/jrkhasky-code/SteamLibraryLauncher/releases/download/{github.rawTag}/SteamLibraryLauncher.zip',
	],
});
