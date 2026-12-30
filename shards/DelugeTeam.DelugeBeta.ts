export default defineShard({
	strategy: async () => {
		const archive = 'https://ftp.osuosl.org/pub/deluge/archive';
		const list = (path: string) => fetch(`${archive}/${path}`).then((response) => response.text());
		const lines = [...(await list('')).matchAll(/href="(\d+\.\d+)\/"/g)]
			.map((match) => match[1]!)
			.toSorted((a, b) => b.localeCompare(a, 'en', { numeric: true }));

		for (const line of lines) {
			const versions = [
				...(await list(`${line}/`)).matchAll(/deluge-(\d+(?:\.\d+)+b\d+)-win32-setup\.exe/g),
			].map((match) => match[1]!);
			const version = versions.toSorted((a, b) => b.localeCompare(a, 'en', { numeric: true }))[0];
			if (version) return { version, data: { line } };
		}
		throw new Error('No beta found');
	},
	urls: ['https://ftp.osuosl.org/pub/deluge/archive/{data.line}/deluge-{version}-win32-setup.exe'],
});
