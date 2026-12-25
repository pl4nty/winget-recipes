export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'keepassxreboot',
		repo: 'keepassxc',
	},
	urls: [
		'https://github.com/keepassxreboot/keepassxc/releases/download/{version}/KeePassXC-{version}-x64.msi',
		'https://github.com/keepassxreboot/keepassxc/releases/download/{version}/KeePassXC-{version}-ARM64.msi',
	],
});
