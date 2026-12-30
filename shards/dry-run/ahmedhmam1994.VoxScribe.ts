export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ahmedhmam1994',
		repo: 'voxscribe-ai-voice-dictation',
		method: 'api-sort',
	},
	urls: [
		{
			url: 'https://github.com/ahmedhmam1994/voxscribe-ai-voice-dictation/releases/download/{github.rawTag}/VoxScribe-Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
