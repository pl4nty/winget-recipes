export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sn4k3',
		repo: 'NetSonar',
	},
	urls: [
		'https://github.com/sn4k3/NetSonar/releases/download/{version}/NetSonar_win-x64_v{version}.msi',
		'https://github.com/sn4k3/NetSonar/releases/download/{version}/NetSonar_win-arm64_v{version}.msi',
	],
});
