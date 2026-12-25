export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Arven-Labs',
		repo: 'truthid',
	},
	urls: [
		'https://github.com/Arven-Labs/truthid/releases/download/v{version}/TruthID_{version}_x64_en-US.msi',
		'https://github.com/Arven-Labs/truthid/releases/download/v{version}/TruthID_{version}_x64-setup.exe',
	],
});
