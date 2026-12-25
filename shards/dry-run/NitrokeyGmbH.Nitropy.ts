export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Nitrokey',
		repo: 'pynitrokey',
	},
	urls: [
		'https://github.com/Nitrokey/pynitrokey/releases/download/v{version}/nitropy-v{version}-x64-windows-installer.msi',
	],
});
