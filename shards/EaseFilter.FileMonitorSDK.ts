export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://www.easefilter.com/download/MonitorFilterSetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.easefilter.com/download/MonitorFilterSetup.exe',
		header: 'last-modified',
	},
	releaseNotes: ({ version }) => ({
		source: 'html',
		sourceUrl: 'https://www.easefilter.com/info/easefilter_changeset.txt',
		regex: new RegExp(
			String.raw`^${version.replaceAll('.', String.raw`\.`)} \([^)]*\)[^\n]*\n([\s\S]*?)(?=^\d+(?:\.\d+)+ \(|(?![\s\S]))`,
			'm',
		),
		releaseNotesUrl: 'https://www.easefilter.com/info/easefilter_changeset.txt',
		cleanup: false,
	}),
	replace: true,
});
