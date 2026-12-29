export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'abusayed0206',
		repo: 'filmie',
	},
	urls: [
		'https://github.com/abusayed0206/filmie/releases/download/v{version}/Filmie-Setup-x64.exe',
	],
});
