export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SosomLab',
		repo: 'nexa-memkeeper',
	},
	urls: [
		'https://github.com/SosomLab/nexa-memkeeper/releases/download/{version}/NexaMemKeeper-{version}-portable.zip',
	],
});
