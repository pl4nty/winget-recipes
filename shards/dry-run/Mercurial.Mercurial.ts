export default defineShard({
	strategy: 'sort-versions',
	sortVersions: {
		url: 'https://mercurial-scm.org/release/windows/',
		regex: /Mercurial-(\d+(?:\.\d+)+)-x86\.exe/i,
	},
	urls: [
		'https://mercurial-scm.org/release/windows/Mercurial-{version}-x86.exe',
		'https://mercurial-scm.org/release/windows/Mercurial-{version}-x64.exe',
		'https://mercurial-scm.org/release/windows/mercurial-{version}-x86.msi',
		'https://mercurial-scm.org/release/windows/mercurial-{version}-x64.msi',
	],
});
