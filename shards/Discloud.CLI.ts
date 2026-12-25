export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'discloud',
		repo: 'cli-dart',
	},
	urls: [
		'https://github.com/discloud/cli-dart/releases/download/{github.rawTag}/discloud-cli-x64-setup.exe',
	],
});
