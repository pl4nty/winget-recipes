export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'drweb86',
		repo: 'butil',
	},
	urls: [
		'https://github.com/drweb86/butil/releases/download/{github.rawTag}/butil_{version}_windows_setup.exe',
	],
});
