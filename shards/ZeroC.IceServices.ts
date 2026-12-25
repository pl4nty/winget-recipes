export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://zeroc.com/ice/downloads',
		regex: /ice\/archive\/v(?<version>(?<series>\d+\.\d+)\.\d+)\.zip/i,
	},
	urls: ['https://download.zeroc.com/ice/{captures.series}/Ice-Services-{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/zeroc-ice/ice/releases/tag/v{version}',
	},
});
