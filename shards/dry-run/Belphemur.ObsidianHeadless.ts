export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Belphemur',
		repo: 'obsidian-headless',
	},
	urls: [
		'https://github.com/Belphemur/obsidian-headless/releases/download/v{version}/obsidian-headless_Windows_arm64.zip',
		'https://github.com/Belphemur/obsidian-headless/releases/download/v{version}/obsidian-headless_Windows_x86_64.zip',
	],
});
