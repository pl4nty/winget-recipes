export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://downloads.kameas.ai/kenaz-plugin/manifest.json',
		path: 'version',
	},
	urls: [
		'https://downloads.kameas.ai/kenaz-plugin/v{version}/kenaz_{version}_windows_amd64.msi',
		'https://downloads.kameas.ai/kenaz-plugin/v{version}/kenaz_{version}_windows_arm64.msi',
	],
});
