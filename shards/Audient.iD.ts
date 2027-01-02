export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://d9w4fhj63j193.cloudfront.net/2025/iD48/Drivers/iD-v4.4.2b6.exe'],
	state: {
		source: 'response-header',
		url: 'https://d9w4fhj63j193.cloudfront.net/2025/iD48/Drivers/iD-v4.4.2b6.exe',
		header: 'etag',
	},
});
