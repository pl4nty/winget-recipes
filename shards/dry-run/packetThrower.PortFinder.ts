export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'packetThrower',
		repo: 'PortFinder',
	},
	urls: [
		'https://github.com/packetThrower/PortFinder/releases/download/v{version}/PortFinder_{version}_amd64_en-US.msi',
		'https://github.com/packetThrower/PortFinder/releases/download/v{version}/PortFinder_{version}_arm64_en-US.msi',
	],
});
