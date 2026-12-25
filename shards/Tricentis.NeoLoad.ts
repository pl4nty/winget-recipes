export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://docs.tricentis.com/neoload-latest/en-us/content/release_notes.htm',
		regex: /New in version (?<version>\d+\.\d+)\b/i,
	},
	version: '{version}.0',
	urls: [
		'https://d24mnm5myvorwj.cloudfront.net/documents/download/neoload/v{version}/neoload_{version|.|_}_0_windows_x64.exe',
		'https://d24mnm5myvorwj.cloudfront.net/documents/download/neoload/v{version}/neoload_{version|.|_}_0_windows_x86.exe',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://docs.tricentis.com/neoload-{version}/en-us/content/release_notes.htm',
	},
});
