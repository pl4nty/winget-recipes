export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dilluti0n',
		repo: 'dpibreak',
	},
	urls: [
		'https://github.com/dilluti0n/dpibreak/releases/download/v{version}/dpibreak-{version}-x86_64-pc-windows-msvc.zip',
	],
});
