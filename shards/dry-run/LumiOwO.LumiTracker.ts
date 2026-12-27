export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LumiOwO',
		repo: 'LumiTracker',
	},
	urls: [
		{
			url: 'https://github.com/LumiOwO/LumiTracker/releases/download/v{version}/LumiTracker_v{version}_Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
