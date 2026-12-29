export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sedislab',
		repo: 'SENTIL',
	},
	urls: [
		'https://github.com/sedislab/SENTIL/releases/download/v{version}/sentil-{version}-x86_64-pc-windows-msvc.zip',
	],
});
