export default defineShard({
	strategy: 'github-commit',
	github: {
		owner: 'superofficial',
		repo: 'Flying-Cube',
		path: 'Flying Cube/Game/Installer/Flying Cube setup.exe',
	},
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://github.com/superofficial/Flying-Cube/raw/{github.commit}/Flying%20Cube/Game/Installer/Flying%20Cube%20setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'value',
		value: '{github.commit}',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/superofficial/Flying-Cube/commits/{github.commit}',
	},
});
