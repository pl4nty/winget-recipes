export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Snesnopic',
		repo: 'mseedout',
	},
	urls: [
		'https://github.com/Snesnopic/mseedout/releases/download/{github.rawTag}/mseedout-windows-x64.zip',
		'https://github.com/Snesnopic/mseedout/releases/download/{github.rawTag}/mseedout-windows-x86.zip',
		'https://github.com/Snesnopic/mseedout/releases/download/{github.rawTag}/mseedout-windows-arm64.zip',
	],
});
