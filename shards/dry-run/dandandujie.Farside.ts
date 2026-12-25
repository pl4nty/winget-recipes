export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dandandujie',
		repo: 'Farside',
	},
	urls: [
		'https://github.com/dandandujie/Farside/releases/download/v{version}/Farside.Setup.{version}.exe',
	],
});
