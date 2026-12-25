export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SnmpLens',
		repo: 'SnmpLens',
	},
	urls: [
		'https://github.com/SnmpLens/SnmpLens/releases/download/{github.rawTag}/SnmpLens-windows-amd64-setup.exe',
	],
});
