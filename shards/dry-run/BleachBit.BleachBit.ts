export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.bleachbit.org/download/windows',
		regex: /BleachBit-(\d+(?:\.\d+)+)-setup\.exe/i,
	},
	// The package version also has the build number (6.0.6.633).
	version: { source: 'display' },
	urls: ['https://download.bleachbit.org/BleachBit-{version}-setup.exe'],
});
