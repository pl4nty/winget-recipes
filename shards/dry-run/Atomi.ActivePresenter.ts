export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://atomisystems.com/download/',
		regex:
			/href=["'](?:https:)?\/\/cdn\.atomisystems\.com\/apdownloads\/ActivePresenter_v(\d+(?:\.\d+)+)_setup\.exe["'][\s\S]*?href=["'](?<notes>\/updates\/ActivePresenter\/v\d+\/releasenotes_v\d+\.html)["']/i,
	},
	urls: ['https://cdn.atomisystems.com/apdownloads/ActivePresenter_v{version}_setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://atomisystems.com{captures.notes}',
	},
});
