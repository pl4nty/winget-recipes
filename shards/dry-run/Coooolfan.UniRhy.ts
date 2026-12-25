export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Coooolfan',
		repo: 'UniRhy',
	},
	urls: [
		'https://github.com/Coooolfan/UniRhy/releases/download/{version}/unirhy-v{version}-windows-x64-setup.exe',
	],
});
