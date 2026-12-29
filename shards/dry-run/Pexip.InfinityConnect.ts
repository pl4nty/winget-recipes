export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.pexip.com/help-center/app-download/previous-releases',
		regex:
			/(?<version>\d+(?:\.\d+)+)\/pexip-infinity-connect_\k<version>-(?<build>[\d._]+)_win-x64\.msi/i,
	},
	urls: [
		'https://www.pexip.com/hubfs/dev-assets/infinity-connect-download-files/{version}/pexip-infinity-connect_{version}-{captures.build}_win-x64.msi',
	],
});
