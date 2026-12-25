export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Auto-Plugin',
		repo: 'milkup',
	},
	urls: [
		'https://github.com/Auto-Plugin/milkup/releases/download/v{version}/milkup.Setup.{version}.exe',
	],
});
