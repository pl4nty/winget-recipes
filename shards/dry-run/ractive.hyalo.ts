export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ractive',
		repo: 'hyalo',
	},
	urls: [
		'https://github.com/ractive/hyalo/releases/download/v{version}/hyalo-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
