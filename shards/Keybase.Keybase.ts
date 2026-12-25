export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://prerelease.keybase.io/update-windows-prod-v2.json',
		path: 'version',
	},
	version: {
		source: 'display',
	},
	state: {
		source: 'value',
		value: '{data.version}',
	},
	urls: ['https://prerelease.keybase.io/windows/Keybase_{version|+|%2B}.amd64.msi'],
});
