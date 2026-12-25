export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ldm0715',
		repo: 'bowen_music',
	},
	urls: [
		'https://github.com/ldm0715/bowen_music/releases/download/v{version}/BowenMusic_{version}_x64_setup.exe',
	],
});
