export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://static3.cdn.ubi.com/orbit/launcher_installer/UbisoftConnectInstaller.exe'],
	replace: true,
});
