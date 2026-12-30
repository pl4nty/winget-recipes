export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'misorafa',
		repo: 'kioku',
	},
	urls: [
		'https://github.com/misorafa/kioku/releases/download/{github.rawTag}/kioku-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
