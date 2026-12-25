export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'alvinashcraft',
		repo: 'heart-it',
	},
	urls: [
		'https://github.com/alvinashcraft/heart-it/releases/download/v{version}/HeartIt.msixbundle',
	],
});
