export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OpenSC',
		repo: 'OpenSC',
	},
	urls: [
		'https://github.com/OpenSC/OpenSC/releases/download/{version}/OpenSC-{version}_x86.msi',
		'https://github.com/OpenSC/OpenSC/releases/download/{version}/OpenSC-{version}_x64.msi',
		'https://github.com/OpenSC/OpenSC/releases/download/{version}/OpenSC-{version}_arm64.msi',
	],
});
