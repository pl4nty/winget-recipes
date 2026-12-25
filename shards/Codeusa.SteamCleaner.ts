export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Codeusa',
		repo: 'SteamCleaner',
	},
	urls: [
		'https://github.com/Codeusa/SteamCleaner/releases/download/{github.rawTag}/SteamCleaner.exe',
	],
});
