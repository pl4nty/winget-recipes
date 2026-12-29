export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://azuresdkartifacts.z5.web.core.windows.net/azd/standalone/release/latest/azd-windows-amd64.msi',
	],
	releaseNotes: {
		releaseNotesUrl: 'https://github.com/Azure/azure-dev/releases',
	},
	state: {
		source: 'value',
		value: '{version}',
	},
});
