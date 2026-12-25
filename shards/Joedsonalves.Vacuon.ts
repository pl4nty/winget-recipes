export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'joedsonalves',
		repo: 'vacuon',
	},
	urls: [
		'https://github.com/joedsonalves/vacuon/releases/download/{github.rawTag}/Vacuon-{version}-win-x64.exe',
	],
});
