export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AchiGever26',
		repo: 'talktype',
	},
	urls: [
		{
			url: 'https://github.com/AchiGever26/talktype/releases/download/{github.rawTag}/TalkType-Setup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
