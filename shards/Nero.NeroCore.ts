export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.nero.com/download.php?id=nerocore_full_installer'],
		regex: /NeroCore-(?<build>\d+(?:\.\d+)+)-Setup\.exe$/i,
	},
	version: {
		source: 'product',
	},
	state: {
		source: 'value',
		value: '{captures.build}',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.nero.com/eng/products/nero-core/',
	},
});
