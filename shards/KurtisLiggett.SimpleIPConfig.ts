export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'KurtisLiggett',
		repo: 'Simple-IP-Config',
	},
	urls: [
		'https://github.com/KurtisLiggett/Simple-IP-Config/releases/download/{github.rawTag}/Simple.IP.Config.Setup.{version}.exe',
	],
});
