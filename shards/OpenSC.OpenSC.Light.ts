export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OpenSC',
		repo: 'OpenSC',
	},
	urls: [
		'https://github.com/OpenSC/OpenSC/releases/download/{github.rawTag}/OpenSC-{version}-Light_x86.msi',
		'https://github.com/OpenSC/OpenSC/releases/download/{github.rawTag}/OpenSC-{version}-Light_x64.msi',
		'https://github.com/OpenSC/OpenSC/releases/download/{github.rawTag}/OpenSC-{version}-Light_arm64.msi',
	],
});
