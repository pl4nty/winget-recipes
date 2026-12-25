const API =
	'https://api.adguard.org/api/2.0/checkupdate.html?app_id=64dbc91754f34b0ebcc6eecadf83eb81&channel=Release&appname=adguard_ru&force=1&os_version=10';

export default defineShard({
	strategy: async () => {
		// The update API only offers the next upgrade step, so follow it from a zero version until it stops.
		let version = '0.0.0.0';
		let url = '';
		for (let step = 0; step < 10; step++) {
			const xml = await fetch(`${API}&version=${version}`).then((response) => response.text());
			const next = /<version><!\[CDATA\[(\d+(?:\.\d+)+)\]\]><\/version>/i.exec(xml)?.[1];
			const link =
				/<update-url><!\[CDATA\[(https:\/\/static\.adtidy\.org\/windows\/setup-[\d.]+\.exe)\]\]><\/update-url>/i.exec(
					xml,
				)?.[1];
			if (!next || next === version) break;
			version = next;
			url = link ?? '';
		}
		if (!url) throw new Error('AdGuard for Windows release not found');

		return { version, data: { url } };
	},
	urls: ({ data: { url } }) => [url],
	releaseNotes: { releaseNotesUrl: 'https://adguard.com/versions/windows/release.html' },
});
