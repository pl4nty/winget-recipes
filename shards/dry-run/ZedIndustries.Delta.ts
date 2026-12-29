export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://delta.dev/api/releases/stable/latest/asset?asset=delta&os=windows&arch=x86_64',
		path: 'version',
	},
	urls: [
		'https://releases.delta.dev/releases/stable/{version}/delta-windows-x86_64-setup.exe',
		'https://releases.delta.dev/releases/stable/{version}/delta-windows-aarch64-setup.exe',
	],
});
