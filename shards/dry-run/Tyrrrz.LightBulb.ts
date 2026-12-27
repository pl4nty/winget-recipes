export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Tyrrrz',
		repo: 'LightBulb',
	},
	urls: [
		'https://github.com/Tyrrrz/LightBulb/releases/download/{version}/LightBulb-Installer.win-arm64.exe',
		'https://github.com/Tyrrrz/LightBulb/releases/download/{version}/LightBulb-Installer.win-x64.exe',
		'https://github.com/Tyrrrz/LightBulb/releases/download/{version}/LightBulb-Installer.win-x86.exe',
	],
});
