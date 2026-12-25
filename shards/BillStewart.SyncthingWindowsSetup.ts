export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Bill-Stewart',
		repo: 'SyncthingWindowsSetup',
	},
	urls: [
		'https://github.com/Bill-Stewart/SyncthingWindowsSetup/releases/download/{github.rawTag}/syncthing-windows-setup-{github.rawTag}.exe',
	],
});
