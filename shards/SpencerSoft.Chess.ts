export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'spencerparkin',
		repo: 'ChessEngine',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/spencerparkin/ChessEngine/releases/download/{github.rawTag}/ChessInstaller.msi',
	],
});
