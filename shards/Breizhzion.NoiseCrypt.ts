export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bzhzion',
		repo: 'noisecrypt',
	},
	urls: [
		'https://github.com/bzhzion/noisecrypt/releases/download/{github.rawTag}/NoiseCrypt-{version}-amd64-setup.exe',
		'https://github.com/bzhzion/noisecrypt/releases/download/{github.rawTag}/NoiseCrypt-{version}-arm64-setup.exe',
	],
});
