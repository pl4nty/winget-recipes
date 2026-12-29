export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'willibrandon',
		repo: 'picket',
	},
	urls: [
		'https://github.com/willibrandon/picket/releases/download/v{version}/picket-v{version}-win-x64.zip',
		'https://github.com/willibrandon/picket/releases/download/v{version}/picket-v{version}-win-arm64.zip',
	],
});
