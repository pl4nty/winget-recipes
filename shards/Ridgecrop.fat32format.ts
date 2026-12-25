export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://ridgecrop.co.uk/fat32format.htm',
		regex: /<b>(\d+\.\d+)<\/b><br>/i,
	},
	urls: ['https://ridgecrop.co.uk/download/fat32format.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://ridgecrop.co.uk/fat32format.htm',
	},
	replace: true,
});
