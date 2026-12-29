export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://windows-components.bitplatform.dev/Bit.BlazorUI.Demo.Client.Windows-win-Setup.exe',
	],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
