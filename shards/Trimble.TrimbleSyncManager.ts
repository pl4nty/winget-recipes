export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://downloads.trimblegeospatial.com/TrimbleSyncManager/TrimbleSyncManager-x86.msi',
		'https://downloads.trimblegeospatial.com/TrimbleSyncManager/TrimbleSyncManager-x64.msi',
	],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
