export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'qier222',
		repo: 'YesPlayMusic',
	},
	urls: [
		'https://github.com/qier222/YesPlayMusic/releases/download/v{version}/YesPlayMusic-{version}-windows-x64-setup.exe',
		'https://github.com/qier222/YesPlayMusic/releases/download/v{version}/YesPlayMusic-{version}-windows-arm64-setup.exe',
	],
});
