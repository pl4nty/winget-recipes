export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://download.itopupdate.com/dl/dualsafe-password-manager-setup.exe'],
	replace: true,
});
