export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PolarGoose',
		repo: 'CoffeeBean',
	},
	urls: ['https://github.com/PolarGoose/CoffeeBean/releases/download/v{version}/CoffeeBean.zip'],
});
