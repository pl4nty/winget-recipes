export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bwets',
		repo: 'MarkdownBlaze',
	},
	urls: [
		'https://github.com/bwets/MarkdownBlaze/releases/download/v{version}/MarkdownBlaze-{version}-win-x64-setup.exe',
	],
});
