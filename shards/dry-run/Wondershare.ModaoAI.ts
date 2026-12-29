export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://modao.cc/ai/static/aiclient/release-index.json',
		path: 'platforms.darwin.arm64.version',
	},
	urls: [
		'https://cdn-release.modao.cc/ai-client/v{version}/windows/modao-ai-{version}-win-x64.exe',
	],
});
