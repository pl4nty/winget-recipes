export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DaikiSuganuma',
		repo: 'winremap',
	},
	urls: [
		'https://github.com/DaikiSuganuma/winremap/releases/download/{github.rawTag}/winremap-setup.exe',
	],
});
