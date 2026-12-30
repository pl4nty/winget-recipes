export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Sadykhzadeh',
		repo: 'ripsem',
	},
	urls: [
		'https://github.com/Sadykhzadeh/ripsem/releases/download/v{version}/ripsem-v{version}-x86_64-pc-windows-msvc.zip',
	],
});
