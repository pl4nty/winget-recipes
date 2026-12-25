export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Aptivi',
		repo: 'BassBoom',
	},
	urls: [
		'https://github.com/Aptivi/BassBoom/releases/download/v{version}/bassboom-win-x64-installer.exe',
		'https://github.com/Aptivi/BassBoom/releases/download/v{version}/bassboom-win-arm64-installer.exe',
	],
});
