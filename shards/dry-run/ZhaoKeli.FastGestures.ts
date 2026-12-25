export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zhaokeli',
		repo: 'FastGestures',
	},
	urls: [
		'https://github.com/zhaokeli/FastGestures/releases/download/{version}/FastGestures-Setup-v{version}_x86.exe',
		'https://github.com/zhaokeli/FastGestures/releases/download/{version}/FastGestures-Setup-v{version}_x64.exe',
	],
});
