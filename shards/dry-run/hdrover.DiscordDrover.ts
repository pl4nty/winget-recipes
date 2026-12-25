export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hdrover',
		repo: 'discord-drover',
	},
	urls: [
		'https://github.com/hdrover/discord-drover/releases/download/v{version}/drover-v{version}.zip',
	],
});
