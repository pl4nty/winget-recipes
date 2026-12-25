export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ElCruncharino',
		repo: 'neostego',
	},
	urls: [
		'https://github.com/ElCruncharino/neostego/releases/download/v{version}/NeoStego-{version}.msi',
	],
});
