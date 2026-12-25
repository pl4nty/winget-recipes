export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'manfred-mueller',
		repo: 'HashMich',
	},
	urls: [
		'https://github.com/manfred-mueller/HashMich/releases/download/{github.rawTag}/HashMich_setup-{version}.exe',
	],
});
