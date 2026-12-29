export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'elibroftw',
		repo: 'music-caster',
	},
	urls: [
		'https://github.com/elibroftw/music-caster/releases/download/{github.rawTag}/Music.Caster_{version}_x64_en-US.msi',
		'https://github.com/elibroftw/music-caster/releases/download/{github.rawTag}/Music.Caster_{version}_arm64_en-US.msi',
	],
});
