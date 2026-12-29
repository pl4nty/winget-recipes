export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'elixpo',
		repo: 'crumb.elixpo',
	},
	urls: [
		'https://github.com/elixpo/crumb.elixpo/releases/download/v{version}/crumb-windows-x86_64.zip',
	],
});
