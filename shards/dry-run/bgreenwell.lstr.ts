export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bgreenwell',
		repo: 'lstr',
	},
	urls: [
		'https://github.com/bgreenwell/lstr/releases/download/v{version}/lstr-x86_64-pc-windows-msvc.msi',
	],
});
