export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://e3.boxcdn.net/box-installers/sync/Sync+4+External/SyncMSI64.msi'],
	replace: true,
});
