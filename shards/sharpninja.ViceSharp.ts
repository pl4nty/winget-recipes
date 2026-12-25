export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sharpninja',
		repo: 'vice-sharp',
	},
	urls: ['https://github.com/sharpninja/vice-sharp/releases/download/v{version}/ViceSharp.msi'],
});
