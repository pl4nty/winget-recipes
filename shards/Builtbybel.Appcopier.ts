export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'builtbybel',
		repo: 'Appcopier',
	},
	urls: [
		'https://github.com/builtbybel/Appcopier/releases/download/{github.rawTag}/appcopier_setup.msi',
	],
});
