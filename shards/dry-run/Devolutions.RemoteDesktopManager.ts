export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://devolutions.net/productinfo.htm',
		regex: /\bRDMmsi\.Version=(\d+(?:\.\d+)+)/i,
	},
	urls: [
		{
			url: 'https://cdn.devolutions.net/download/Setup.RemoteDesktopManager.{version}.msi',
			overrides: {
				Architecture: 'neutral',
			},
		},
		'https://cdn.devolutions.net/download/Setup.RemoteDesktopManager.win-x64.{version}.msi',
		'https://cdn.devolutions.net/download/Setup.RemoteDesktopManager.win-arm64.{version}.msi',
		{
			url: 'https://cdn.devolutions.net/download/Setup.RemoteDesktopManager.{version}.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
		'https://cdn.devolutions.net/download/Setup.RemoteDesktopManager.win-x64.{version}.exe',
		'https://cdn.devolutions.net/download/Setup.RemoteDesktopManager.win-arm64.{version}.exe',
	],
});
