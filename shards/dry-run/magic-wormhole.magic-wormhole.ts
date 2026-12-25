export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aquacash5',
		repo: 'magic-wormhole-exe',
	},
	urls: [
		'https://github.com/aquacash5/magic-wormhole-exe/releases/download/{version}/wormhole.exe',
	],
});
