export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://static-openapi.stepfun.com/stepcode/latest.json',
		path: 'version',
	},
	urls: [
		'https://static-openapi.stepfun.com/stepcode/{version}/step-{version}-windows-x64.zip',
		'https://static-openapi.stepfun.com/stepcode/{version}/step-{version}-windows-arm64.zip',
	],
});
