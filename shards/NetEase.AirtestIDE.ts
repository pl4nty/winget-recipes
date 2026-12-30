export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://airtest.netease.com/changelog.html',
		regex: /AirtestIDE-win-(\d+(?:[._]\d+)+)\.zip/i,
	},
	urls: [
		'https://airtestproject.s3.netease.com/downloads/AirtestIDE/win64/AirtestIDE-win-{version}.zip',
	],
	state: {
		source: 'value',
		value: '{version}',
	},
});
