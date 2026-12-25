export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Jelmerro',
		repo: 'Vieb',
	},
	urls: ['https://github.com/Jelmerro/Vieb/releases/download/{version}/Vieb.Setup.{version}.exe'],
});
