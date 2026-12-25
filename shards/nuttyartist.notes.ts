export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nuttyartist',
		repo: 'notes',
	},
	urls: [
		'https://github.com/nuttyartist/notes/releases/download/{github.rawTag}/NotesSetup_{version}.exe',
	],
});
