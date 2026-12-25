export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.simetrix.co.uk/downloads/download-elements.html',
		regex:
			/download\.simetrix\.co\.uk\/0\/(?<version>\d)(?<minor>\d)\/release\/(?<patch>\d+)\/Elements-setup\.exe/i,
	},
	version: '{version}.{captures.minor}.{captures.patch}',
	urls: [
		{
			url: 'https://download.simetrix.co.uk/0/{version}{captures.minor}/release/{captures.patch}/Elements-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
