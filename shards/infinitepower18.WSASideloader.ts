export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'infinitepower18',
		repo: 'WSA-Sideloader',
	},
	urls: [
		'https://github.com/infinitepower18/WSA-Sideloader/releases/download/{github.rawTag}/WSASideloader_{version}_x64.exe',
		'https://github.com/infinitepower18/WSA-Sideloader/releases/download/{github.rawTag}/WSASideloader_{version}_arm64.exe',
		'https://github.com/infinitepower18/WSA-Sideloader/releases/download/{github.rawTag}/WSASideloader_{version}_x64_portable.zip',
		'https://github.com/infinitepower18/WSA-Sideloader/releases/download/{github.rawTag}/WSASideloader_{version}_arm64_portable.zip',
	],
});
