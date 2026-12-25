export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vooccc',
		repo: 'liuruyan',
	},
	urls: [
		'https://github.com/vooccc/liuruyan/releases/download/v{version}/liuruyan_{version}_x64-setup.exe',
	],
});
