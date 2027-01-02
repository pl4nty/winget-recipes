export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://d2dv27o1k99orf.cloudfront.net/windows-installer/HaystackEditorSetup.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://haystackeditor.com/changelog',
	},
});
