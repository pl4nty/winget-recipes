export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'protocolbuffers',
		repo: 'protobuf',
	},
	urls: [
		'https://github.com/protocolbuffers/protobuf/releases/download/v{version}/protoc-{version}-win32.zip',
		'https://github.com/protocolbuffers/protobuf/releases/download/v{version}/protoc-{version}-win64.zip',
	],
});
