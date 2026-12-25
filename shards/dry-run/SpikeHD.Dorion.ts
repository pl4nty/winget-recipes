export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SpikeHD',
		repo: 'Dorion',
	},
	urls: [
		'https://github.com/SpikeHD/Dorion/releases/download/v{version}/Dorion_{version}_x64_en-US.msi',
	],
});
