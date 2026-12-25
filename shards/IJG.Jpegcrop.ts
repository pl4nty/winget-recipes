export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://jpegclub.org/preview/jpegcrop.txt',
		regex: /(?<![\d.])(\d{4}(?:\.\d+)?)(?=[,:-])/i,
	},
	urls: [
		{
			url: 'https://jpegclub.org/jpegcrop.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://jpegclub.org/preview/jpegcrop.txt',
	},
	replace: true,
});
