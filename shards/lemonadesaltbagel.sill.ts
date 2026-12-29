export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lemonadesaltbagel',
		repo: 'sill',
	},
	urls: [
		'https://github.com/lemonadesaltbagel/sill/releases/download/v{version}/sill-windows-x64.zip',
	],
});
