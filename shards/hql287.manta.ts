export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hql287',
		repo: 'Manta',
	},
	urls: [
		'https://github.com/hql287/Manta/releases/download/{github.rawTag}/Manta.Setup.{version}.exe',
	],
});
