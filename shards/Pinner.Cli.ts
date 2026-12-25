export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LumeWeb',
		repo: 'pinner-cli',
	},
	urls: [
		'https://github.com/LumeWeb/pinner-cli/releases/download/v{version}/pinner-cli_{version}_windows_arm64.zip',
		'https://github.com/LumeWeb/pinner-cli/releases/download/v{version}/pinner-cli_{version}_windows_amd64.zip',
	],
});
