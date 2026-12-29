export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'suchokrates1',
		repo: 'lupa-releases',
	},
	urls: [
		'https://github.com/suchokrates1/lupa-releases/releases/download/v{version}/Lupa-{version}.msi',
	],
});
