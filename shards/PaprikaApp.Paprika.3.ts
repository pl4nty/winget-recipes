export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://www.paprikaapp.com/downloads/windows/latest/PaprikaSetup.msi'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
