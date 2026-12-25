export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pius-pp',
		repo: 'celestial-mihomo-client-public',
	},
	urls: [
		'https://github.com/pius-pp/celestial-mihomo-client-public/releases/download/v{version}/Celestial_{version}_x64-setup.exe',
	],
});
