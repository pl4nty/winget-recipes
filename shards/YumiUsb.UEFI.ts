export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://yumiusb.com/yumi-uefi/',
		regex: /YUMI-UEFI-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: [
		{
			url: 'https://yumiusb.com/?pdl_download=YUMI/YUMI-UEFI-{version}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://yumiusb.com/yumi-uefi/',
	},
});
