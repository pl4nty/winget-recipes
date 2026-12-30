export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://download.itopvpn.com/installer/iTopVPN_setup_Free.exe'],
	replace: true,
});
