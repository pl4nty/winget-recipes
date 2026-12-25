export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kelsierbot',
		repo: 'GrimoireTUI',
	},
	urls: [
		'https://github.com/kelsierbot/GrimoireTUI/releases/download/{github.rawTag}/grimoire-tui-x86_64-pc-windows-msvc.zip',
	],
});
