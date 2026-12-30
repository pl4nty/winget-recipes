export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bzhzion',
		repo: 'beammeup',
	},
	urls: [
		'https://github.com/bzhzion/beammeup/releases/download/{github.rawTag}/BeamMeUp_{version}_x64-setup.exe',
		'https://github.com/bzhzion/beammeup/releases/download/{github.rawTag}/BeamMeUp_{version}_x64_en-US.msi',
	],
});
