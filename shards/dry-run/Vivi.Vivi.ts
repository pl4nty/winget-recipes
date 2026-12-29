export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://vivi.atlassian.net/wiki/spaces/VRB/overview',
		regex: /\+Receiver\+Release\+(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://downloads.vivi.io/app/ViviSetup-{version}.msi',
		'https://downloads.vivi.io/app/ViviSetup64-{version}.msi',
	],
});
