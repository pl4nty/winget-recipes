export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://license.liquidfiles.com/download/clients.json',
		regex: /admin_msi\/LiquidFiles_OutlookPlugin_Admin_(\d+(?:\.\d+)+)\.msi/i,
	},
	urls: [
		'https://updates.liquidfiles.com/clients/outlook/admin_msi/LiquidFiles_OutlookPlugin_Admin_{version}.msi',
	],
});
