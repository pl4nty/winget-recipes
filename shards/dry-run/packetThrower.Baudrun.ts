export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'packetThrower',
		repo: 'Baudrun',
	},
	urls: [
		'https://github.com/packetThrower/Baudrun/releases/download/v{version}/Baudrun_{version}_amd64_en-US.msi',
	],
});
