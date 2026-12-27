export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LuigiElleBalotta',
		repo: 'AIUsage.NET',
	},
	urls: [
		{
			url: 'https://github.com/LuigiElleBalotta/AIUsage.NET/releases/download/v{version}/AIUsage.NET-win-Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
