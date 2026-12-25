export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dscharrer',
		repo: 'innoextract',
	},
	urls: [
		'https://github.com/dscharrer/innoextract/releases/download/{github.rawTag}/innoextract-{version}-windows.zip',
	],
});
