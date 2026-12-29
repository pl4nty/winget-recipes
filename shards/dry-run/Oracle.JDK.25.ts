export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://download.oracle.com/java/25/latest/jdk-25_windows-x64_bin.msi',
		regex: /\s*Kit\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://download.oracle.com/java/25/archive/jdk-{version}_windows-x64_bin.msi'],
});
