export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://launcher.mojang.com/download/MinecraftInstaller.msi'],
	state: {
		source: 'response-header',
		url: 'https://launcher.mojang.com/download/MinecraftInstaller.msi',
		header: 'etag',
	},
	replace: true,
});
