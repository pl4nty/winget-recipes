export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'YoannDev90',
		repo: 'android-tools',
	},
	urls: [
		'https://github.com/YoannDev90/android-tools/releases/download/v{version}/assetgen-x86_64-pc-windows-msvc.zip',
	],
});
