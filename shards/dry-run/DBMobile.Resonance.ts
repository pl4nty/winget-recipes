export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'db-mobile',
		repo: 'resonance',
	},
	urls: [
		'https://github.com/db-mobile/resonance/releases/download/v{version}/Resonance_{version}_x64-setup.exe',
		'https://github.com/db-mobile/resonance/releases/download/v{version}/Resonance_{version}_arm64-setup.exe',
	],
});
