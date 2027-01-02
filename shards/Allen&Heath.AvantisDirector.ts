export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		'https://www.allen-heath.com/content/uploads/2025/02/Avantis-Director-V1.33-Installer.exe_.zip',
	],
	state: { source: 'value', value: '{version}' },
});
