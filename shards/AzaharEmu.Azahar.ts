export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'azahar-emu',
		repo: 'azahar',
	},
	urls: [
		'https://github.com/azahar-emu/azahar/releases/download/{github.rawTag}/azahar-windows-msvc-{version}-installer.exe',
	],
});
