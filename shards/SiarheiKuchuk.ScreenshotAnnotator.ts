export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'drweb86',
		repo: 'annotator',
	},
	urls: [
		{
			url: 'https://github.com/drweb86/annotator/releases/download/{version}/screenshot-annotator_{version}_windows_setup.exe',
			overrides: {
				Architecture: 'arm64',
			},
		},
		{
			url: 'https://github.com/drweb86/annotator/releases/download/{version}/screenshot-annotator_{version}_windows_setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
