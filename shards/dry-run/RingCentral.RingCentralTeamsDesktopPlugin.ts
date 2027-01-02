export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://teams.ringcentral.com/assets/desktop-plugin/rc/prod-v2/windows/build.yml',
	},
	urls: [
		'https://teams.ringcentral.com/assets/desktop-plugin/rc/packages/windows/RingCentralForTeamsDesktopPlugin-{version}-ia32.exe',
		'https://teams.ringcentral.com/assets/desktop-plugin/rc/packages/windows/RingCentralForTeamsDesktopPlugin-{version}-x64.exe',
		'https://teams.ringcentral.com/assets/desktop-plugin/rc/packages/windows/RingCentralForTeamsDesktopPlugin-admin-{version}-ia32.msi',
		'https://teams.ringcentral.com/assets/desktop-plugin/rc/packages/windows/RingCentralForTeamsDesktopPlugin-admin-{version}-x64.msi',
	],
});
