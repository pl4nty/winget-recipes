export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Shemnei',
		repo: 'punktf',
	},
	urls: [
		'https://github.com/Shemnei/punktf/releases/download/v{version}/punktf-x86_64-pc-windows-msvc-static.zip',
	],
});
