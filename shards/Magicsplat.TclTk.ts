export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sourceforge.net/projects/magicsplat/rss?path=/magicsplat-tcl',
		regex: /\/magicsplat-tcl\/tcl-(?<tcl>8\.6\.\d+)-installer-(?<version>1\.\d+\.\d+)-x64\.msi/i,
	},
	urls: [
		'https://sourceforge.net/projects/magicsplat/files/magicsplat-tcl/tcl-{captures.tcl}-installer-{version}-x86.msi/download',
		'https://sourceforge.net/projects/magicsplat/files/magicsplat-tcl/tcl-{captures.tcl}-installer-{version}-x64.msi/download',
	],
});
