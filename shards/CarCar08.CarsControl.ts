export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CarCar08',
		repo: 'cars-control',
	},
	urls: [
		'https://github.com/CarCar08/cars-control/releases/download/v{version}/CarsControl-Setup-{version}.exe',
	],
});
