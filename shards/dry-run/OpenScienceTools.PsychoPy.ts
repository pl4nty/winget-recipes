export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.psychopy.org/download.html',
		regex:
			/(?<url>https:\/\/github\.com\/psychopy\/psychopy\/releases\/download\/(?<version>\d+(?:\.\d+)+)\/StandalonePsychoPy-[^"]+-win64-3\.10\.exe)/i,
	},
	urls: ['{captures.url}'],
});
