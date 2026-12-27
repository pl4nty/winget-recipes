export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OldUnreal',
		repo: 'UnrealTournamentPatches',
		tagRegex: /[a-z].*$/,
	},
	urls: [
		'https://github.com/OldUnreal/FullGameInstallers/releases/download/windows-game-installers/UT_GOTY.exe',
	],
	state: {
		source: 'response-header',
		url: 'https://github.com/OldUnreal/FullGameInstallers/releases/download/windows-game-installers/UT_GOTY.exe',
		header: 'etag',
	},
	releaseNotes: {
		source: 'github',
		owner: 'OldUnreal',
		repo: 'FullGameInstallers',
		tag: 'windows-game-installers',
	},
	replace: true,
});
