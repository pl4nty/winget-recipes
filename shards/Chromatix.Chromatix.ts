export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chromatix-app',
		repo: 'chromatix-release',
	},
	urls: [
		'https://github.com/chromatix-app/chromatix-release/releases/download/{github.rawTag}/Chromatix-{version}-windows.exe',
	],
});
