export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'abhayraghuwanshi',
		repo: 'cooldesk-extension',
	},
	urls: [
		'https://github.com/abhayraghuwanshi/cooldesk-extension/releases/download/v{version}/CoolDesk_{version}_x64-setup-winget.exe',
	],
});
