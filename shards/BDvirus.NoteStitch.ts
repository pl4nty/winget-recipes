export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BDvirus',
		repo: 'NoteStitch',
	},
	urls: [
		'https://github.com/BDvirus/NoteStitch/releases/download/{github.rawTag}/NoteStitch-Setup.exe',
	],
});
