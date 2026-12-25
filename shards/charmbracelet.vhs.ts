export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'charmbracelet',
		repo: 'vhs',
	},
	urls: [
		'https://github.com/charmbracelet/vhs/releases/download/{github.rawTag}/vhs_{version}_Windows_i386.zip',
		'https://github.com/charmbracelet/vhs/releases/download/{github.rawTag}/vhs_{version}_Windows_x86_64.zip',
	],
});
