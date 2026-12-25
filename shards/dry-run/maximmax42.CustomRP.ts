export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'maximmax42',
		repo: 'Discord-CustomRP',
	},
	urls: [
		'https://github.com/maximmax42/Discord-CustomRP/releases/download/{version}/CustomRP.{version}.exe',
	],
});
