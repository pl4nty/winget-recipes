export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://www.mercurial-scm.org/release/tortoisehg/windows/',
		regex: /tortoisehg-(\d+(?:\.\d+)+)-x86\.msi/i,
	},
	urls: [
		'https://www.mercurial-scm.org/release/tortoisehg/windows/tortoisehg-{version}-x86.msi',
		'https://www.mercurial-scm.org/release/tortoisehg/windows/tortoisehg-{version}-x64.msi',
	],
});
