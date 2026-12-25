export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://the-sz.com/products/portscan/',
		regex: /title="Version (\d+\.\d+) &middot;/i,
	},
	urls: ['https://the-sz.com/products/portscan/history/{version}/PortScan.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://the-sz.com/common/history.php?product=portscan',
	},
});
