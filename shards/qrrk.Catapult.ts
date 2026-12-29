export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'qrrk',
		repo: 'Catapult',
	},
	urls: [
		'https://github.com/qrrk/Catapult/releases/download/{version}/catapult-win-x64-{version}.exe',
	],
});
