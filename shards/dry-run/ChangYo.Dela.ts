export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Chang-Yo',
		repo: 'Dela',
	},
	urls: [
		'https://github.com/Chang-Yo/Dela/releases/download/v{version}/Dela-{version}-win-x64.exe',
	],
});
