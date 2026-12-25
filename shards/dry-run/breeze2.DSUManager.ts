export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'breeze2',
		repo: 'dsu-manager-guides',
	},
	urls: [
		'https://github.com/breeze2/dsu-manager-guides/releases/download/v{version}/DSUManager_{version}_x64-setup.exe',
		'https://github.com/breeze2/dsu-manager-guides/releases/download/v{version}/DSUManager_{version}_x64_en-US.msi',
	],
});
