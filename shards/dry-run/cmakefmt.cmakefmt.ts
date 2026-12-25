export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cmakefmt',
		repo: 'cmakefmt',
	},
	urls: [
		'https://github.com/cmakefmt/cmakefmt/releases/download/v{version}/cmakefmt-{version}-x86_64-pc-windows-msvc.zip',
	],
});
