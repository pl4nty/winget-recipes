export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'readwiseio',
		repo: 'reader-desktop-releases',
		tagRegex: /^reader-desktop-v/,
	},
	urls: [
		'https://github.com/readwiseio/reader-desktop-releases/releases/download/{github.rawTag}/Reader_{version}_x64-setup.exe',
		'https://github.com/readwiseio/reader-desktop-releases/releases/download/{github.rawTag}/Reader_{version}_x64_en-US.msi',
	],
});
