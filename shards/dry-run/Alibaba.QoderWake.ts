export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://download.qoder.com/qoderwake/channels/manifest.json',
		path: 'latest',
	},
	urls: [
		'https://download.qoder.com/qoderwake/installers/{version}/qoderwake_{version}_windows_amd64_installer.exe',
	],
});
