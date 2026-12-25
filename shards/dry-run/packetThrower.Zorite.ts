export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'packetThrower',
		repo: 'zorite',
	},
	urls: [
		'https://github.com/packetThrower/zorite/releases/download/v{version}/Zorite_{version}_amd64_en-US.msi',
	],
});
