export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		'https://download.microsoft.com/download/1/6/9/1698b73e-f6c5-44ad-b2cf-88d21d610897/Microsoft Fluent Fonts for non-Windows OS.zip',
	],
	state: { source: 'value', value: '{version}' },
});
