export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Xmarmalade',
		repo: 'alisthelper',
	},
	urls: [
		'https://github.com/Xmarmalade/alisthelper/releases/download/{github.rawTag}/AlistHelper_installer_v{version}_windows-x86_64.exe',
	],
	version: 'vv{version}',
});
