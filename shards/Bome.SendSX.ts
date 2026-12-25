export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.bome.com/products/sendsx',
		regex: /href="https:\/\/download\.bome\.com\/SendSX_(\d+\.\d+)\.(?<build>\d+)\.exe"/i,
	},
	urls: ['https://download.bome.com/SendSX_{version}.{captures.build}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.bome.com/products/sendsx',
	},
});
