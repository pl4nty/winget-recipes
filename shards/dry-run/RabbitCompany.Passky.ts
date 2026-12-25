export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Rabbit-Company',
		repo: 'Passky-Desktop',
	},
	urls: [
		'https://github.com/Rabbit-Company/Passky-Desktop/releases/download/v{version}/Passky.Setup.{version}.exe',
	],
});
