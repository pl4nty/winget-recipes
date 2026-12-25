export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DonutWare',
		repo: 'Fladder',
	},
	urls: [
		'https://github.com/DonutWare/Fladder/releases/download/{github.rawTag}/Fladder-Windows-{version}-Setup.exe',
	],
});
