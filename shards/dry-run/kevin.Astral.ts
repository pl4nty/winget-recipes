export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ldoubil',
		repo: 'astral',
	},
	urls: [
		'https://github.com/ldoubil/astral/releases/download/v{version}/astral-windows-x64-zip.zip',
		'https://github.com/ldoubil/astral/releases/download/v{version}/astral-windows-x64-setup.exe',
	],
});
