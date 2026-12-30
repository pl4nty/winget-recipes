export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'rishiyaduwanshi',
		repo: 'boiler',
	},
	urls: [
		'https://github.com/rishiyaduwanshi/boiler/releases/download/v{version}/boiler_Windows_x86_64.zip',
		'https://github.com/rishiyaduwanshi/boiler/releases/download/v{version}/boiler_Windows_arm64.zip',
	],
});
