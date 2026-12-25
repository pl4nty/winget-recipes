export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'storytold',
		repo: 'artcraft',
		tagRegex: /^artcraft-v/,
	},
	urls: [
		'https://github.com/storytold/artcraft/releases/download/{github.rawTag}/ArtCraft_{version}_x64-setup.exe',
		'https://github.com/storytold/artcraft/releases/download/{github.rawTag}/ArtCraft_{version}_x64_en-US.msi',
	],
});
