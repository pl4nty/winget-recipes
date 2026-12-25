export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://dl.enforce.dev/chainctl/latest/metadata.json',
		path: 'version',
	},
	urls: [
		'https://dl.enforce.dev/chainctl/{version}/chainctl_windows_x86_64.exe',
		'https://dl.enforce.dev/chainctl/{version}/chainctl_windows_arm64.exe',
	],
});
