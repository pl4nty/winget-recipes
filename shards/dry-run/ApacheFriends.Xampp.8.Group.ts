function xampp(minor: string, folder: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://sourceforge.net/projects/xampp/rss?path=/XAMPP%20Windows',
			regex: new RegExp(
				String.raw`\/XAMPP%20Windows\/(?<dir>8\.${minor}\.\d+)\/xampp-windows-x64-(?<version>\k<dir>-\d+)-(?<vc>V[CS]\d+)-installer\.exe\/download`,
				'i',
			),
		},
		urls: [
			`https://sourceforge.net/projects/xampp/files/XAMPP%20Windows/{captures.dir}/xampp-windows-x64-{version}-{captures.vc}-installer.exe${folder}`,
		],
	});
}

export default {
	'ApacheFriends.Xampp.8.1': xampp('1', '/download'),
	'ApacheFriends.Xampp.8.2': xampp('2', ''),
};
