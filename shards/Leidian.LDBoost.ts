export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: [
		'https://cdn.ldboost.com/pc_release/dist/010314/ldboostinstaller_official_27_010314_88.exe',
	],
	state: { source: 'value', value: '{version}' },
});
