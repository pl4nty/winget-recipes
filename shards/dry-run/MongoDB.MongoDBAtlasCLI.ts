export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://downloads.mongodb.org/mongocli/mongodb-atlas-cli.json',
		path: 'version',
	},
	urls: ['https://fastdl.mongodb.org/mongocli/mongodb-atlas-cli_{version}_windows_x86_64.msi'],
});
