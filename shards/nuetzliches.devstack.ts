export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nuetzliches',
		repo: 'devstack',
	},
	urls: [
		'https://github.com/nuetzliches/devstack/releases/download/v{version}/devstack-x86_64-pc-windows-msvc.zip',
	],
});
