export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'willibrandon',
		repo: 'scout',
	},
	urls: [
		'https://github.com/willibrandon/scout/releases/download/v{version}/scout-win-x64.msi',
		'https://github.com/willibrandon/scout/releases/download/v{version}/scout-win-arm64.msi',
	],
});
