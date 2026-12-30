export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://oss.xljsci.com/download/latest.yml',
		regex: /xiaolvjing_downloader_setup_(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://oss.xljsci.com/download/xiaolvjing_downloader_setup_{version}.exe'],
});
