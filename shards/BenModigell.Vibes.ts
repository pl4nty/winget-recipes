export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'benmdg',
		repo: 'vibes-releases',
	},
	urls: [
		'https://github.com/benmdg/vibes-releases/releases/download/{github.rawTag}/Vibes_{version}_x64-setup.exe',
	],
});
