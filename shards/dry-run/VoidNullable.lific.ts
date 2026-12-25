export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'VoidNullable',
		repo: 'lific',
	},
	urls: [
		'https://github.com/VoidNullable/lific/releases/download/v{version}/lific-windows-x86_64.exe',
	],
});
