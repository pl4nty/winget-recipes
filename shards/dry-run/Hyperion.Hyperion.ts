export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hyperion-project',
		repo: 'hyperion.ng',
	},
	urls: [
		'https://github.com/hyperion-project/hyperion.ng/releases/download/{version}/Hyperion-{version}-Windows-x64.exe',
	],
});
