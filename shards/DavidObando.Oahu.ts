export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DavidObando',
		repo: 'Oahu',
	},
	urls: [
		'https://github.com/DavidObando/Oahu/releases/download/{github.rawTag}/Oahu-{version}-win-arm64-Setup.exe',
		'https://github.com/DavidObando/Oahu/releases/download/{github.rawTag}/Oahu-{version}-win-x64-Setup.exe',
	],
});
