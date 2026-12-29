export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://download.todesktop.com/230821hmyd974o7/td-latest.json',
		path: 'version',
	},
	urls: [
		'https://updates.desktop.delta.app/versions/{version}/windows/nsis/x64',
		'https://updates.desktop.delta.app/versions/{version}/windows/nsis/arm64',
	],
});
