const ROOT = 'https://downloads.bicomsystems.com/desktop/glocom/public/';

export default defineShard({
	strategy: async () => {
		// Release directories are listed in a plain index; some releases ship only macOS/Linux builds,
		// so take the newest stable release whose glocom directory carries the Windows installers.
		const index = await fetch(ROOT).then((response) => response.text());
		const compare = (a: string, b: string) => {
			const x = a.split('.').map(Number);
			const y = b.split('.').map(Number);
			for (let i = 0; i < Math.max(x.length, y.length); i++)
				if ((x[i] ?? 0) !== (y[i] ?? 0)) return (y[i] ?? 0) - (x[i] ?? 0);
			return 0;
		};
		const versions = [
			...new Set([...index.matchAll(/href=["'](\d+(?:\.\d+)+)\/["']/gi)].map((m) => m[1]!)),
		].sort(compare);

		for (const version of versions.slice(0, 10)) {
			const dir = `${ROOT}${version}/glocom/`;
			const urls = [`${dir}gloCOM-${version}.exe`, `${dir}gloCOM-${version}.msix`];
			const found = await Promise.all(
				urls.map((url) => fetch(url, { method: 'HEAD' }).then((response) => response.ok)),
			);
			if (found.every(Boolean)) {
				// winget-pkgs always uses four parts (7.6.2 is 7.6.2.0)
				return {
					version: version.split('.').length === 3 ? `${version}.0` : version,
					data: { urls },
				};
			}
		}
		throw new Error('No Bicom Systems release with gloCOM Windows installers found');
	},
	urls: ({ data: { urls } }) => urls,
});
