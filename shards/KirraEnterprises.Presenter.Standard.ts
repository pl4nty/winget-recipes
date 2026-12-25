export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://presenter.software/download/',
		regex: /\/dl\/Presenter_Standard_Setup_(?<version>\d+(?:-\d+)+)\.exe/i,
	},
	version: '{version|-|.}',
	urls: ['https://presenter.software/dl/Presenter_Standard_Setup_{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://presenter.software/download/',
	},
});
