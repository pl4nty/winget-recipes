export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'curtisgalloway',
		repo: 'panio',
	},
	urls: [
		'https://github.com/curtisgalloway/panio/releases/download/v{version}/panio-{version}-x86_64-pc-windows-msvc.zip',
	],
});
