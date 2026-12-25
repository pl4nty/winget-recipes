export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Azure',
		repo: 'azure-iot-explorer',
	},
	urls: [
		'https://github.com/Azure/azure-iot-explorer/releases/download/v{version}/Azure.IoT.Explorer.Preview.{version}.msi',
	],
});
