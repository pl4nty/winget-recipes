export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://sourceforge.net/projects/xampp/rss?path=/XAMPP%20Windows',
		regex:
			/\/XAMPP%20Windows\/(?<dir>8\.1\.\d+)\/xampp-windows-x64-(?<version>\k<dir>-\d+)-(?<vc>V[CS]\d+)-installer\.exe\/download/i,
	},
	urls: [
		'https://sourceforge.net/projects/xampp/files/XAMPP%20Windows/{captures.dir}/xampp-windows-x64-{version}-{captures.vc}-installer.exe/download',
	],
});
