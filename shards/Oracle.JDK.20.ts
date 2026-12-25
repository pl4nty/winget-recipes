export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.oracle.com/java/technologies/javase/jdk20-archive-downloads.html',
		regex:
			/download\.oracle\.com\/java\/20\/archive\/jdk-(?<version>20\.\d+\.\d+)_windows-x64_bin\.msi/i,
	},
	version: '{version}.0',
	urls: [
		'https://download.oracle.com/java/20/archive/jdk-{version}_windows-x64_bin.msi',
		'https://download.oracle.com/java/20/archive/jdk-{version}_windows-x64_bin.exe',
	],
});
