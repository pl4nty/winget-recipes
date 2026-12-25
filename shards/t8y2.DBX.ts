export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 't8y2',
		repo: 'dbx',
	},
	urls: [
		'https://github.com/t8y2/dbx/releases/download/v{version}/DBX_{version}_x64-setup.exe',
		'https://github.com/t8y2/dbx/releases/download/v{version}/DBX_{version}_arm64-setup.exe',
		'https://github.com/t8y2/dbx/releases/download/v{version}/DBX_{version}_x64_en-US.msi',
		'https://github.com/t8y2/dbx/releases/download/v{version}/DBX_{version}_arm64_en-US.msi',
	],
});
