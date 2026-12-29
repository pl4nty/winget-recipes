export default defineShard({
	strategy: 'xml',
	xml: {
		url: 'https://sddashboarddownloads.sandisk.com/wdDashboard/config/lista_updater.xml',
		path: 'lista.0.Application_Installer.0.version.0',
	},
	urls: ['https://sddashboarddownloads.sandisk.com/wdDashboard/DashboardSetupSA.exe'],
});
