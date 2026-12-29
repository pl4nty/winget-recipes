export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://update.munixo.com/client_windows_stable/munixo-Client.latest.msi'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
