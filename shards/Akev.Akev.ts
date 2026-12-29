export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'akevdev',
		repo: 'akev',
	},
	urls: [
		'https://github.com/akevdev/akev/releases/download/v{version}/Akev_{version}_x64-setup.exe',
		'https://github.com/akevdev/akev/releases/download/v{version}/Akev_{version}_arm64-setup.exe',
	],
});
