const ARCHIVE = 'https://download.kerio.com/archive/';

export default defineShard({
	strategy: async () => {
		// The archive lists Kerio Connect releases newest first; posting one returns its files.
		const index = await fetch(ARCHIVE).then((response) => response.text());
		const release = /version0\s*=\s*new Array\(\s*""\s*,\s*"([^"]+)"/i.exec(index)?.[1];
		if (!release) throw new Error('Kerio Connect release not found');

		const files = await fetch(`${ARCHIVE}download.php`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
			body: new URLSearchParams({ product: 'Kerio Connect', version: release }),
		}).then((response) => response.text());
		const urls = [
			...new Set(
				[
					...files.matchAll(
						/https:\/\/cdn\.kerio\.com\/dwn\/connect\/[^"'<>\s]+-koff-[^"'<>\s]+-win(?:32|64)\.msi/gi,
					),
				].map(([url]) => url),
			),
		];
		const { major, minor, build } =
			/koff-(?<major>\d+)\.(?<minor>\d+)\.\d+-(?<build>\d+)/i.exec(urls[0] ?? '')?.groups ?? {};
		if (urls.length !== 2 || !major || !minor || !build)
			throw new Error('Kerio Outlook Connector MSIs not found');

		return { version: `${major}.${minor}.${build}`, data: { urls } };
	},
	urls: ({ data: { urls } }) => urls,
});
