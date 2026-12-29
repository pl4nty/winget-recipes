export default defineShard({
	strategy: 'yaml',
	yaml: {
		url: 'https://downloads.npass.app/windows/latest.yml',
		path: 'version',
	},
	urls: [
		'https://downloads.npass.app/windows/NordPassSetup.exe',
		'https://downloads.npass.app/windows/NordPassSetup.msi',
	],
});
