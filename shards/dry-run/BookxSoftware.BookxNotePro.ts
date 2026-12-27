export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'http://www.bookxnote.com/',
		regex:
			/href=["']http:\/\/www\.bookxnote\.com\/setup\/bookxnotepro-windows-x86-(?<x86>\d+(?:\.\d+)+-\d{8})\.zip["'][\s\S]*?href=["']http:\/\/www\.bookxnote\.com\/setup\/bookxnotepro-windows-x64-(?<version>\d+(?:\.\d+)+)-(?<date>\d{8})\.zip["']/i,
	},
	urls: [
		'http://www.bookxnote.com/setup/bookxnotepro-windows-x86-{captures.x86}.zip',
		'http://www.bookxnote.com/setup/bookxnotepro-windows-x64-{version}-{captures.date}.zip',
	],
});
