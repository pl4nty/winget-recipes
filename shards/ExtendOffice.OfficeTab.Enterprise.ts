export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://download.extendoffice.com/downloads/SetupOfficeTabEnterpriseMSIx64.msi'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
