export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Kontsedal',
		repo: 'monghoul-public',
	},
	urls: [
		'https://github.com/Kontsedal/monghoul-public/releases/download/v{version}/Monghoul_{version}_x64-setup.exe',
	],
});
