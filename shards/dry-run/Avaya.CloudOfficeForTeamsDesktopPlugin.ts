export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://teams.ringcentral.com/assets/desktop-plugin/avaya/latest/windows/AvayaCloudOfficeForTeamsDesktopPlugin-admin.msi',
	],
});
