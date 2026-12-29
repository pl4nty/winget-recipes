export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jetyu',
		repo: 'Snaptium',
	},
	urls: [
		'https://github.com/jetyu/Snaptium/releases/download/v{version}/NoteWizard-Windows-x64.exe',
	],
});
