export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Bronya0',
		repo: 'Kafka-King',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});
