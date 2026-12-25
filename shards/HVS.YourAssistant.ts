export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Harshvs2003',
		repo: 'Your-s_Assistant_Releases',
	},
	urls: [
		{
			url: 'https://github.com/Harshvs2003/Your-s_Assistant_Releases/releases/download/{github.rawTag}/AssistantAppInstaller.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
