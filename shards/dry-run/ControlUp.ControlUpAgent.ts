export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.controlup.com/download-center/',
		regex: /ControlUpAgent-net48-x64-(\d+(?:\.\d+)+)-signed\.msi/i,
	},
	urls: [
		'https://downloads.controlup.com/agent/{version}/ControlUpAgent-net48-x64-{version}-signed.msi',
	],
});
