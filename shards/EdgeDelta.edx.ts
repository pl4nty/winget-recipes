export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'edgedelta',
		repo: 'edx',
	},
	urls: [
		'https://github.com/edgedelta/edx/releases/download/{github.rawTag}/edx_{version}_Windows_arm64.zip',
		'https://github.com/edgedelta/edx/releases/download/{github.rawTag}/edx_{version}_Windows_x86_64.zip',
	],
});
