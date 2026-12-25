export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wazero',
		repo: 'wazero',
	},
	urls: [
		'https://github.com/wazero/wazero/releases/download/v{version}/wazero_{version}_windows_amd64.zip',
	],
});
