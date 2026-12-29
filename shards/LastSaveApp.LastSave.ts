export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LastSaveApp',
		repo: 'lastsave',
	},
	urls: [
		'https://github.com/LastSaveApp/lastsave/releases/download/v{version}/LastSave-Setup.exe',
	],
});
