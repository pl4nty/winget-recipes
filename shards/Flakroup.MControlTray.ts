export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Flakroup',
		repo: 'MControlTray',
	},
	urls: [
		'https://github.com/Flakroup/MControlTray/releases/download/{github.rawTag}/MControlTray-win-x64.exe',
	],
});
