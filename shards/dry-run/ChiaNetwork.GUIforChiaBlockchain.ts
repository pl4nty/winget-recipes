export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Chia-Network',
		repo: 'chia-blockchain',
	},
	urls: [
		'https://github.com/Chia-Network/chia-blockchain/releases/download/{version}/ChiaSetup-{version}.exe',
	],
});
