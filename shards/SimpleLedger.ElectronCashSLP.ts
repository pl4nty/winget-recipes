export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'simpleledger',
		repo: 'Electron-Cash-SLP',
	},
	urls: [
		'https://github.com/simpleledger/Electron-Cash-SLP/releases/download/{github.rawTag}/Electron-Cash-SLP-{version}-setup.exe',
	],
});
