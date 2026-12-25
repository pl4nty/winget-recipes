export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'willibrandon',
		repo: 'pgtail',
	},
	urls: [
		'https://github.com/willibrandon/pgtail/releases/download/v{version}/pgtail-windows-x86_64.msi',
	],
});
