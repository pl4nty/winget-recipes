export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'owayo',
		repo: 'noslop',
	},
	urls: [
		'https://github.com/owayo/noslop/releases/download/v{version}/noslop-{version}-x86_64-pc-windows-msvc.zip',
	],
});
