export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.satsignal.eu/software/wxtrack.htm',
		regex: /href="wxtrack\.(?<file>\d+(?:\.\d+)+)\.zip"/i,
	},
	version: {
		source: 'file',
	},
	urls: [
		{
			url: 'https://www.satsignal.eu/software/wxtrack.{captures.file}.zip',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.satsignal.eu/software/wxtrack.htm',
	},
});
