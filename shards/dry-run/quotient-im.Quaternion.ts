export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'quotient-im',
		repo: 'Quaternion',
	},
	urls: [
		'https://github.com/quotient-im/Quaternion/releases/download/{version}/quaternion-{version}.zip',
	],
});
