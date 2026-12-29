export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'charmbracelet',
		repo: 'melt',
	},
	urls: [
		'https://github.com/charmbracelet/melt/releases/download/v{version}/melt_{version}_Windows_i386.zip',
		'https://github.com/charmbracelet/melt/releases/download/v{version}/melt_{version}_Windows_x86_64.zip',
	],
});
