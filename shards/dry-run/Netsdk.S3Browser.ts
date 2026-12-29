export default defineShard({
	strategy: 'page-match',
	version: '{version|-|.}',
	pageMatch: {
		url: 'https://s3browser.com/download.aspx',
		regex: /download\/s3browser-(\d+(?:-\d+)+)\.msi/i,
	},
	urls: [
		'https://s3browser.com/download/s3browser-{version}.msi',
		'https://s3browser.com/download/s3browser-{version}.exe',
	],
});
