export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://backupkit.io/releases/BackupKit-Setup.exe'],
	state: {
		source: 'value',
		value: '{version}',
	},
	replace: true,
});
