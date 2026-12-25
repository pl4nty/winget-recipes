export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://hhdsoftware.com/virtual-usb-tools/history',
		regex: /<h2><span>Version<\/span>\s*<span>(\d+(?:\.\d+)+)<\/span>/i,
	},
	urls: [
		{
			url: 'https://hhdsoftware.com/download/virtual-usb-tools.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://hhdsoftware.com/download/virtual-usb-tools-arm64.exe',
			overrides: {
				Architecture: 'arm64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://hhdsoftware.com/virtual-usb-tools/history',
	},
});
