export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://tunnelbear.s3.amazonaws.com/downloads/pc/TunnelBear-Installer.exe'],
});
