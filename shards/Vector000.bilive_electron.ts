export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Vector000',
		repo: 'bilive_electron',
	},
	urls: [
		'https://github.com/Vector000/bilive_electron/releases/download/{github.rawTag}/Bilive_Electron-{version}-setup.exe',
	],
});
