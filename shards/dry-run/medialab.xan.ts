export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'medialab',
		repo: 'xan',
	},
	urls: [
		'https://github.com/medialab/xan/releases/download/{version}/xan-x86_64-pc-windows-msvc.zip',
	],
});
