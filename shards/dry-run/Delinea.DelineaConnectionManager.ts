export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://downloads.cm.thycotic.com/Delinea.ConnectionManager.WindowsInstaller.msi'],
});
