export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://dotnet.microsoft.com/en-us/download/dotnet-framework',
		regex: /\.NET Framework (4\.6\.\d)/,
	},
	urls: [
		{
			url: 'https://download.microsoft.com/download/e/e/c/eec79116-8305-4bd0-aa83-27610987eec6/NDP462-DevPack-KB3151934-ENU.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://download.microsoft.com/download/e/e/c/eec79116-8305-4bd0-aa83-27610987eec6/NDP462-DevPack-KB3151934-ENU.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://download.microsoft.com/download/e/e/c/eec79116-8305-4bd0-aa83-27610987eec6/NDP462-DevPack-KB3151934-ENU.exe',
			overrides: {
				Architecture: 'arm',
			},
		},
		{
			url: 'https://download.microsoft.com/download/e/e/c/eec79116-8305-4bd0-aa83-27610987eec6/NDP462-DevPack-KB3151934-ENU.exe',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
});
