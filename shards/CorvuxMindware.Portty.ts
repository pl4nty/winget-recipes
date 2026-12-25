export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mrtechnoo',
		repo: 'portty',
	},
	urls: [
		'https://github.com/mrtechnoo/portty/releases/download/{github.rawTag}/portty-{github.rawTag}-x86_64-pc-windows-msvc.zip',
	],
});
