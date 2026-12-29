export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mitos-editor',
		repo: 'mitos',
	},
	urls: [
		'https://github.com/mitos-editor/mitos/releases/download/v{version}/mitos-v{version}-aarch64-windows.zip',
		'https://github.com/mitos-editor/mitos/releases/download/v{version}/mitos-v{version}-x86_64-windows.zip',
	],
});
