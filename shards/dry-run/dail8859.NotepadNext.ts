export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dail8859',
		repo: 'NotepadNext',
	},
	urls: [
		'https://github.com/dail8859/NotepadNext/releases/download/v{version}/NotepadNext-v{version}-Installer.exe',
	],
});
