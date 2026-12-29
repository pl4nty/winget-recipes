export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vorgtrom',
		repo: 'capsule-notch',
	},
	urls: [
		'https://github.com/vorgtrom/capsule-notch/releases/download/v{version}/Capsule-v{version}.zip',
	],
});
