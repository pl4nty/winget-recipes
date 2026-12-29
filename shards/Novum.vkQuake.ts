export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Novum',
		repo: 'vkQuake',
	},
	urls: [
		'https://github.com/Novum/vkQuake/releases/download/{version}/vkQuake-{version}_windows_x64.zip',
		'https://github.com/Novum/vkQuake/releases/download/{version}/vkQuake-{version}_windows_arm64.zip',
	],
});
