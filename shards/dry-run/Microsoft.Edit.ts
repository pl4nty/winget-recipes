export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'edit',
	},
	urls: [
		'https://github.com/microsoft/edit/releases/download/v{version}/edit-{version}-x86_64-windows.zip',
		'https://github.com/microsoft/edit/releases/download/v{version}/edit-{version}-aarch64-windows.zip',
	],
});
