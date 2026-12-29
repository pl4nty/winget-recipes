export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Vitzso',
		repo: 'open-fit',
	},
	urls: [
		'https://github.com/Vitzso/open-fit/releases/download/v{version}/OpenFit-Setup-{version}.exe',
	],
});
