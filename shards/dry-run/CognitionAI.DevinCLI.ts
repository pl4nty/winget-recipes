export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://static.devin.ai/cli/current/manifest.json',
		path: 'version',
	},
	urls: [
		'https://static.devin.ai/cli/{version}/devin-{version}-x86_64-pc-windows.zip',
		'https://static.devin.ai/cli/{version}/devin-{version}-aarch64-pc-windows.zip',
	],
});
