export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Darkace01',
		repo: 'pushback',
	},
	urls: [
		'https://github.com/Darkace01/pushback/releases/download/v{version}/Pushback-{version}-win-x64.exe',
	],
});
