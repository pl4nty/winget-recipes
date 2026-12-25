export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'afonsojramos',
		repo: 'discrakt',
	},
	urls: [
		'https://github.com/afonsojramos/discrakt/releases/download/v{version}/Discrakt_{version}_win64.msi',
	],
});
