export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xoofx',
		repo: 'kalk',
	},
	urls: [
		'https://github.com/xoofx/kalk/releases/download/{version}/kalk.{version}.win-x64.zip',
		'https://github.com/xoofx/kalk/releases/download/{version}/kalk.{version}.win-arm64.zip',
	],
});
