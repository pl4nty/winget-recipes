export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jalijaak',
		repo: 'MemoryScreenSaverPlusX_Release',
	},
	urls: [
		'https://github.com/jalijaak/MemoryScreenSaverPlusX_Release/releases/download/v{version}/MemoryScreenSaverPlus-Setup-v{version}-win-x64.exe',
	],
});
