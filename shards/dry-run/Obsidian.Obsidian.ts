export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'obsidianmd',
		repo: 'obsidian-releases',
	},
	urls: [
		'https://github.com/obsidianmd/obsidian-releases/releases/download/v{version}/Obsidian-{version}.exe',
	],
});
