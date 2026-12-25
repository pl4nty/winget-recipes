export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'game1024',
		repo: 'OpenSpeedy',
	},
	urls: [
		{
			url: 'https://github.com/game1024/OpenSpeedy/releases/download/{github.rawTag}/OpenSpeedy-{version}-portable-signed.zip',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
