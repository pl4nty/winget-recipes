export default defineShard({
	strategy: 'github-release',
	github: {
		owner: '0neGal',
		repo: 'viper',
	},
	urls: ['https://github.com/0neGal/viper/releases/download/v{version}/Viper-Setup-{version}.exe'],
});
