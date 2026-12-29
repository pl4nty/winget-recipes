export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Bronya0',
		repo: 'Kafka-King',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^Kafka-King-v\d+(?:[._]\d+)*-windows-amd64\.zip$/i,
		perPage: 100,
	},
});
