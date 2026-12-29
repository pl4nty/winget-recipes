export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'crmne',
		repo: 'spotifast',
	},
	urls: [
		'https://github.com/crmne/spotifast/releases/download/v{version}/spotifast-v{version}-x86_64-pc-windows-msvc.msi',
		'https://github.com/crmne/spotifast/releases/download/v{version}/spotifast-v{version}-aarch64-pc-windows-msvc.msi',
	],
});
