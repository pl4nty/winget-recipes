export default defineShard({
	strategy: 'page-match',
	version: '{version|_|.}',
	pageMatch: {
		url: 'https://www.iplato.com/support-centre/installing-the-iplato-toolbar-via-a-centrally-controlled-it-team/',
		regex: /iPlato_toolbar_(\d+(?:_\d+)+)_admin\.msi/i,
	},
	urls: ['https://download.iplato.com/iPlato_toolbar_{version}_admin.msi'],
});
