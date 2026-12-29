export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'leonaaraujo',
		repo: 'companion',
	},
	urls: [
		'https://github.com/leonaaraujo/companion/releases/download/{github.rawTag}/Companion.{version}.exe',
	],
});
