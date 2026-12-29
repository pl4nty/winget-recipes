export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://tandemhealth.blob.core.windows.net/tandem-public/launchable-native/Tandem%20Installer.msi',
	],
});
