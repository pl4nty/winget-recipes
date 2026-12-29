export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aquamoth',
		repo: 'parterre',
	},
	urls: [
		'https://github.com/aquamoth/parterre/releases/download/v{version}/parterre-{version}-x86_64-pc-windows-msvc.zip',
		'https://github.com/aquamoth/parterre/releases/download/v{version}/parterre-{version}-x86_64-pc-windows-msvc.msi',
	],
});
