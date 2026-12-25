export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SecureCloudGroup',
		repo: 'SmartBrain_3000',
	},
	urls: [
		'https://github.com/SecureCloudGroup/SmartBrain_3000/releases/download/v{version}/SmartBrain-windows.zip',
	],
});
