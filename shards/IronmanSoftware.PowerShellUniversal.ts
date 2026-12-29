export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://devolutions.net/productinfo.htm',
		regex: /PSU\.Version=(?<version>\d+\.\d+\.\d+)\.(?<revision>\d+)/i,
	},
	urls: [
		{
			url: 'https://cdn.devolutions.net/download/Devolutions.PowerShellUniversal.{version}.{captures.revision}.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
