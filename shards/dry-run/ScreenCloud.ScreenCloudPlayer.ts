export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://release.screen.cloud/player/desktop/channel/stable/latest.yml',
	},
	urls: [
		'https://release.screen.cloud/player/desktop/channel/stable/scplayer_{version}_win32_ia32.exe',
		'https://release.screen.cloud/player/desktop/channel/stable/scplayer_{version}_win32_x64.exe',
		'https://release.screen.cloud/player/desktop/channel/stable/scplayer_{version}_win32_ia32.msi',
		'https://release.screen.cloud/player/desktop/channel/stable/scplayer_{version}_win32_x64.msi',
	],
});
