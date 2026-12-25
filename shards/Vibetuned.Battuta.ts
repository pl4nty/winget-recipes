export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vibetuned',
		repo: 'battuta',
	},
	urls: [
		'https://github.com/vibetuned/battuta/releases/download/v{version}/battuta_{version}_x64-setup.exe',
	],
});
