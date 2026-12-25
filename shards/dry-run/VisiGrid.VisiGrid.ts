export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'VisiGrid',
		repo: 'VisiGrid',
	},
	urls: [
		'https://github.com/VisiGrid/VisiGrid/releases/download/v{version}/VisiGrid-windows-x64.zip',
	],
});
