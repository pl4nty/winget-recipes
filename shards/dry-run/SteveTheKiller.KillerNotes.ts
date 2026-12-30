export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SteveTheKiller',
		repo: 'KillerNotes',
	},
	urls: [
		'https://github.com/SteveTheKiller/KillerNotes/releases/download/v{version}/KillerNotes.exe',
	],
});
