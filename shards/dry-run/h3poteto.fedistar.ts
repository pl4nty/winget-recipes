export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'h3poteto',
		repo: 'fedistar',
	},
	urls: [
		'https://github.com/h3poteto/fedistar/releases/download/v{version}/fedistar_{version}_x64_en-US.msi',
	],
});
