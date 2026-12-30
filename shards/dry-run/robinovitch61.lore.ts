export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'robinovitch61',
		repo: 'lore',
	},
	urls: [
		'https://github.com/robinovitch61/lore/releases/download/v{version}/lore_{version}_Windows_i386.zip',
		'https://github.com/robinovitch61/lore/releases/download/v{version}/lore_{version}_Windows_x86_64.zip',
		'https://github.com/robinovitch61/lore/releases/download/v{version}/lore_{version}_Windows_arm64.zip',
	],
});
