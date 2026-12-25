export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xhcoding',
		repo: 'sshpass-win32',
	},
	urls: [
		{
			url: 'https://github.com/xhcoding/sshpass-win32/releases/download/v{version}/sshpass.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
