export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jakubix30',
		repo: 'ytdlp-interface-winget',
	},
	urls: [
		'https://github.com/jakubix30/ytdlp-interface-winget/releases/download/v{version}/ytdlp-interface-installer.exe',
	],
});
