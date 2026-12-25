export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://downloads.claude.ai/claude-science/latest/manifest.json',
		path: 'version',
	},
	urls: [
		'https://downloads.claude.ai/claude-science/{version}/windows-x64.exe',
		'https://downloads.claude.ai/claude-science/{version}/windows-arm64.exe',
	],
});
