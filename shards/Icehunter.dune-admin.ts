export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Icehunter',
		repo: 'dune-admin',
	},
	urls: [
		'https://github.com/Icehunter/dune-admin/releases/download/v{version}/dune-admin_windows_amd64.zip',
	],
});
