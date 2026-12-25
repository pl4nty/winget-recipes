export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ddanilov',
		repo: 'soundscape',
	},
	urls: [
		'https://github.com/ddanilov/soundscape/releases/download/{github.rawTag}/soundscape-{version}-win64.exe',
	],
});
