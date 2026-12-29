export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://support.thejoyapp.com/en/articles/11484251-installing-joyconnect-universal',
		regex: /installers\/JoyConnectUniversal\.Installer\.(\d+(?:\.\d+)+)\.x86\.msi/i,
	},
	urls: [
		'https://builds.thejoyapp.com/jcu/installers/JoyConnectUniversal.Installer.{version}.x86.msi',
	],
});
