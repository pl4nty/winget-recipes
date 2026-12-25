export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ossia',
		repo: 'score',
	},
	urls: [
		'https://github.com/ossia/score/releases/download/v{version}/ossia.score-{version}-x86_64.exe',
		'https://github.com/ossia/score/releases/download/v{version}/ossia.score-{version}-aarch64.exe',
	],
});
