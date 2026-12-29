export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://www.coolutils.com/Downloads/MailViewer.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.coolutils.com/Downloads/MailViewer.exe',
		header: 'etag',
	},
	replace: true,
});
