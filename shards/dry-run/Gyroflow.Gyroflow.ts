export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gyroflow',
		repo: 'gyroflow',
	},
	urls: [
		'https://github.com/gyroflow/gyroflow/releases/download/v{version}/Gyroflow-windows64.zip',
	],
});
