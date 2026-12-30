export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		'https://api.fuze.com/citadel/v1/applications/fuzeapp/windows/versions/latest/download/perMachineInstaller',
	],
	state: { source: 'value', value: '{version}' },
});
