export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://dotnet.microsoft.com/en-us/download/dotnet-framework',
		regex: /\.NET Framework (4\.\d\.\d)/,
	},
	urls: [
		{
			url: 'https://download.microsoft.com/download/8/1/8/81877d8b-a9b2-4153-9ad2-63a6441d11dd/NDP481-DevPack-ENU.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://download.microsoft.com/download/8/1/8/81877d8b-a9b2-4153-9ad2-63a6441d11dd/NDP481-DevPack-ENU.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://download.microsoft.com/download/8/1/8/81877d8b-a9b2-4153-9ad2-63a6441d11dd/NDP481-DevPack-ENU.exe',
			overrides: {
				Architecture: 'arm64',
			},
		},
		{
			url: 'https://download.microsoft.com/download/8/1/8/81877d8b-a9b2-4153-9ad2-63a6441d11dd/NDP481-DevPack-ENU.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
