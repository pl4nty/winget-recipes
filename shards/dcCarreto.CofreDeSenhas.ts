export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dcCarreto',
		repo: 'CofreDeSenhas',
	},
	urls: [
		'https://github.com/dcCarreto/CofreDeSenhas/releases/download/v{version}/CofreDeSenhas-Setup-{version}.exe',
	],
});
