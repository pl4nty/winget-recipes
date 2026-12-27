export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://support.bluestacks.com/api/v2/help_center/en-us/articles/4402611273485.json',
		regex:
			/(?<url>https:\/\/ak-build\.bluestacks\.com\/public\/app-player\/windows\/nxt\/(?<version>\d+(?:\.\d+)+)\/[0-9a-f]+\/FullInstaller\/x64\/BlueStacksFullInstaller_\d+(?:\.\d+)+_amd64_native\.exe)/i,
	},
	urls: ['{captures.url}'],
	releaseNotes: {
		releaseNotesUrl: 'https://support.bluestacks.com/hc/en-us/articles/360056960211',
	},
});
