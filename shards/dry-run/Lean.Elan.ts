export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'leanprover',
		repo: 'elan',
	},
	urls: [
		'https://github.com/leanprover/elan/releases/download/v{version}/elan-x86_64-pc-windows-msvc.zip',
	],
});
