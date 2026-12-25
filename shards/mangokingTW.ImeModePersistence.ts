export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mangokingTW',
		repo: 'ImeModePersistence',
	},
	urls: [
		'https://github.com/mangokingTW/ImeModePersistence/releases/download/{github.rawTag}/ImeModePersistence-{version}-setup.exe',
	],
});
