export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	state: {
		source: 'value',
		value: '{version}',
	},
	urls: ['https://www.hibitsoft.ir/HibitStartup/HiBitStartupManager-setup.exe'],
	releaseNotes: { releaseNotesUrl: 'http://www.hibitsoft.ir/HibitStartup/Changelog.txt' },
});
