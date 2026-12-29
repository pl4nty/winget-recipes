export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'groovg',
		repo: 'clipjournal',
	},
	urls: [
		'https://github.com/groovg/clipjournal/releases/download/v{version}/clipjournal.exe',
	],
});
