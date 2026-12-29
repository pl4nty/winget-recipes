export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://promptflowartifact.blob.core.windows.net/msi-installer/promptflow-1.17.1.msi'],
	state: {
		source: 'value',
		value: '{version}',
	},
});
