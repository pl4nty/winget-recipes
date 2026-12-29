export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://amazoncloudwatch-agent.s3.amazonaws.com/info/latest/CWAGENT_VERSION',
		regex: /^\s*(\d+(?:\.[0-9a-z]+)+)\s*$/i,
	},
	version: {
		source: 'display',
	},
	urls: [
		'https://amazoncloudwatch-agent.s3.amazonaws.com/windows/amd64/{version}/amazon-cloudwatch-agent.msi',
	],
});
