export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lbsong01',
		repo: 'notepadlite',
	},
	urls: [
		'https://github.com/lbsong01/notepadlite/releases/download/{github.rawTag}/NotepadLite-{version}-win-x64.zip',
	],
});
