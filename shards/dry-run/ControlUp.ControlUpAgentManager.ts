export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.controlup.com/download-center/',
		regex:
			/(\d+(?:\.\d+)+)\/ControlUpAgent-RealTimeAgentManager-net8-x64-signed-\d+(?:\.\d+)+\.zip/i,
	},
	urls: [
		'https://downloads.controlup.com/agent_manager/{version}/ControlUpAgent-RealTimeAgentManager-net8-x64-signed-{version}.zip',
	],
});
