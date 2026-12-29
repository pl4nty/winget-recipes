export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://storage.googleapis.com/dart-archive/channels/stable/release/latest/VERSION',
		path: 'version',
	},
	urls: [
		'https://storage.googleapis.com/dart-archive/channels/stable/release/{version}/sdk/dartsdk-windows-x64-release.zip',
		'https://storage.googleapis.com/dart-archive/channels/stable/release/{version}/sdk/dartsdk-windows-arm64-release.zip',
	],
});
