export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'scottlz0310',
		repo: 'clp2cfg',
	},
	urls: [
		'https://github.com/scottlz0310/clp2cfg/releases/download/v{version}/clp2cfg-x86_64-pc-windows-msvc.zip',
	],
});
