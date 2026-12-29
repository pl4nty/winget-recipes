export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ryanbiddy',
		repo: 'uoink',
	},
	urls: [
		'https://github.com/ryanbiddy/uoink/releases/download/v{version}/Uoink-Setup-{version}.exe',
	],
});
