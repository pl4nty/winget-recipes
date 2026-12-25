export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jli-software',
		repo: 'utterform',
	},
	urls: [
		'https://github.com/jli-software/utterform/releases/download/{github.rawTag}/utterform-windows-x86_64-setup.exe',
	],
});
