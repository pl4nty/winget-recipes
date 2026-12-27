export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'eddacraft',
		repo: 'anvil',
		method: 'api-list',
		kind: 'all',
	},
	urls: [
		'https://github.com/eddacraft/anvil/releases/download/v{version}/eddacraft-anvil-x86_64-pc-windows-msvc.zip',
		'https://github.com/eddacraft/anvil/releases/download/v{version}/eddacraft-anvil-aarch64-pc-windows-msvc.zip',
	],
});
