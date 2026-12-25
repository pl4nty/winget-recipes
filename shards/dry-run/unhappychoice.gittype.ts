export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'unhappychoice',
		repo: 'gittype',
	},
	urls: [
		'https://github.com/unhappychoice/gittype/releases/download/v{version}/gittype-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
