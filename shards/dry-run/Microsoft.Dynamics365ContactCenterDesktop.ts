export default defineShard({
	strategy: 'static',
	version: { source: 'display' },
	urls: [
		'https://download.microsoft.com/download/66f92d0c-2ff6-4843-aaa0-6320b8184ee5/Microsoft.Dynamics.CompanionApp.Installer.msi',
	],
});
