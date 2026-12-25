export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SnailKM',
		repo: 'SnailKM-Software',
	},
	urls: [
		'https://github.com/SnailKM/SnailKM-Software/releases/download/v{version}/SnailKM-Setup-{version}.exe',
	],
});
