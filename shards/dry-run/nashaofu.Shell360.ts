export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nashaofu',
		repo: 'shell360',
	},
	urls: [
		'https://github.com/nashaofu/shell360/releases/download/v{version}/Shell360_{version}_x86-setup.exe',
		'https://github.com/nashaofu/shell360/releases/download/v{version}/Shell360_{version}_x64-setup.exe',
		'https://github.com/nashaofu/shell360/releases/download/v{version}/Shell360_{version}_arm64-setup.exe',
	],
});
