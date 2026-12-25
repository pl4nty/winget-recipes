export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.axis.com/support/tools/axis-device-manager',
		regex: />Version (?<version>\d+\.\d+\.\d+)</i,
	},
	urls: [
		{
			url: 'https://www.axis.com/ftp/pub_soft/cam_srv/adm/{version|.|_}/AXISDeviceManagerSetup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.axis.com/ftp/pub_soft/cam_srv/adm/{version|.|_}/relnote.md',
	},
});
