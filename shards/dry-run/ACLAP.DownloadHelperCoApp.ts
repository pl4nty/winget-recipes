export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aclap-dev',
		repo: 'vdhcoapp',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/aclap-dev/vdhcoapp/releases/download/{github.rawTag}/vdhcoapp-windows-i686-installer.exe',
		'https://github.com/aclap-dev/vdhcoapp/releases/download/{github.rawTag}/vdhcoapp-windows-x86_64-installer.exe',
	],
});
