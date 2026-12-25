export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://javascriptobfuscator.com/downloads.aspx',
		regex: /\/download\/javascriptobfuscator-(\d+(?:\.\d+)+)\.zip/i,
	},
	urls: ['https://javascriptobfuscator.com/download/javascriptobfuscator-{version}.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://javascriptobfuscator.com/downloads.aspx',
	},
});
