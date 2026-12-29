export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://powershelluniversal.devolutions.net/',
		regex: /\.PowerShellUniversal",version:"(\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://cdn.devolutions.net/download/Devolutions.PowerShellUniversal.{version}.0.msi',
			overrides: { Architecture: 'x64' },
		},
	],
});
