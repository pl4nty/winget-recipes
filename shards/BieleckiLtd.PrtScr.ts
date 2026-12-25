export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BieleckiLtd',
		repo: 'PrtScr-releases',
	},
	urls: [
		'https://github.com/BieleckiLtd/PrtScr-releases/releases/download/{github.rawTag}/PrtScr-{version}-win-x64-setup.exe',
	],
});
