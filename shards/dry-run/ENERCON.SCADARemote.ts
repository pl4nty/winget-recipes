export default defineShard({
	strategy: 'page-match',
	version: '{version|-|.}',
	pageMatch: {
		url: 'https://www.enercon.de/en/service/scada-remote',
		regex: /enercon-scada-remote-(\d+(?:-\d+)+)-setup\.msi/i,
	},
	urls: [
		'https://ecprdscadaremotegwcst.blob.core.windows.net/scadaremote/enercon-scada-remote-{version}-setup.msi',
	],
});
