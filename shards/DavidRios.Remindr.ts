export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MrDavidRios',
		repo: 'remindr',
	},
	urls: [
		'https://github.com/MrDavidRios/remindr/releases/download/{github.rawTag}/Remindr-{version}-win-x64.exe',
	],
});
