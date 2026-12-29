export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://www.thorlabs.com/api/software_pages/check_updates?ItemID=EXULUS',
		path: 'ItemID.0.SoftwarePkg.0.VersionNumber.0',
	},
	urls: ['ItemID.0.SoftwarePkg.0.DownloadLink.0'],
});
