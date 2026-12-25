export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'shawnbanasick',
		repo: 'kade',
	},
	urls: [
		'https://github.com/shawnbanasick/kade/releases/download/v{version}/KADE.Setup.{version}.exe',
	],
});
