export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fluentmoheshwar',
		repo: 'useful-tools',
	},
	urls: [
		'https://github.com/fluentmoheshwar/useful-tools/releases/download/{github.rawTag}/Useful_Tools_For_Windows_Installer.exe',
	],
});
