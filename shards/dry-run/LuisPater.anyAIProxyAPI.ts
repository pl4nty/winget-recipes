export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'luispater',
		repo: 'anyAIProxyAPI',
	},
	urls: [
		'https://github.com/luispater/anyAIProxyAPI/releases/download/v{version}/anyAIProxyAPI_Windows_i386.zip',
		'https://github.com/luispater/anyAIProxyAPI/releases/download/v{version}/anyAIProxyAPI_Windows_x86_64.zip',
		'https://github.com/luispater/anyAIProxyAPI/releases/download/v{version}/anyAIProxyAPI_Windows_arm64.zip',
	],
});
