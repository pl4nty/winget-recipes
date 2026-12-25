export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'swim2sun',
		repo: 'migu-music-dl',
		tagRegex: /^app-v/,
	},
	urls: [
		'https://github.com/swim2sun/migu-music-dl/releases/download/{github.rawTag}/migu-music-dl_{version}_x64_en-US.msi',
	],
});
