export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ahmedthebest31',
		repo: 'ClipType',
	},
	urls: [
		'https://github.com/ahmedthebest31/ClipType/releases/download/{github.rawTag}/ClipType-Windows-x64.exe',
	],
});
