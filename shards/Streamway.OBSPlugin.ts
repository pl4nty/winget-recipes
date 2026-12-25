export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'streamwayin',
		repo: 'obs-multistream',
		method: 'api-sort',
		tagRegex: /^(?=\d+(?:\.\d+)+$)/,
	},
	urls: [
		{
			url: 'https://github.com/streamwayin/obs-multistream/releases/download/{github.rawTag}/Streamway_multistreaming_plugin.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
