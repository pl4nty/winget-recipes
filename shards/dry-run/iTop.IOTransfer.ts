export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://download.itopvpn.com/download/iotpc/iotransfer_setup_V4.exe'],
	replace: true,
});
