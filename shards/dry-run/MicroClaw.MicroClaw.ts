export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microclaw',
		repo: 'microclaw',
	},
	urls: [
		'https://github.com/microclaw/microclaw/releases/download/v{version}/microclaw-{version}-x86_64-windows-msvc.zip',
	],
});
