export default defineShard({
	strategy: 'static',
	version: { source: 'product' },
	urls: ['https://down.360safe.com/360CleanMasterPC/Setup_360CleanMaster.exe'],
});
