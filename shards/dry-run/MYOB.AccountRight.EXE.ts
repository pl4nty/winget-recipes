export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://download.myob.com/arl/Current/MYOB_AccountRight.exe'],
});
