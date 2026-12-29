export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://carrycode.ai/welcome.json',
		path: 'latest_version',
	},
	urls: ['https://cdn.carrycode.ai/releases/{version}/carrycode-{version}-windows-x86_64.zip'],
});
