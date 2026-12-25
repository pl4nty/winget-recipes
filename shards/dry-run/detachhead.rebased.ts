export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DetachHead',
		repo: 'rebased',
	},
	urls: [
		'https://github.com/DetachHead/rebased/releases/download/{version}/rebased.exe',
		'https://github.com/DetachHead/rebased/releases/download/{version}/rebased-aarch64.exe',
	],
});
