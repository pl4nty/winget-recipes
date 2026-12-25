export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kxxt',
		repo: 'WSLDiskShrinker',
	},
	urls: [
		{
			url: 'https://github.com/kxxt/WSLDiskShrinker/releases/download/{github.rawTag}/wsl-disk-shrinker-setup.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
