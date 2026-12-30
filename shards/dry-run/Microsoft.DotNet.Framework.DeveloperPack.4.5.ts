export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://dotnet.microsoft.com/en-us/download/dotnet-framework',
		regex: /\.NET Framework (4\.5\.\d)/,
	},
	urls: [
		'https://download.microsoft.com/download/4/3/B/43B61315-B2CE-4F5B-9E32-34CCA07B2F0E/NDP452-KB2901951-x86-x64-DevPack.exe',
	],
});
