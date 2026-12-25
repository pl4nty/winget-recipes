export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'charmbracelet',
		repo: 'mods',
	},
	urls: [
		'https://github.com/charmbracelet/mods/releases/download/{github.rawTag}/mods_{version}_Windows_x86_64.zip',
		'https://github.com/charmbracelet/mods/releases/download/{github.rawTag}/mods_{version}_Windows_arm64.zip',
	],
});
