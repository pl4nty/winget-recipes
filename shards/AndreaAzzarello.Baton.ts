export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AndreaAzzarello',
		repo: 'baton',
	},
	urls: [
		'https://github.com/AndreaAzzarello/baton/releases/download/v{version}/Baton-Setup-{version}.exe',
	],
});
