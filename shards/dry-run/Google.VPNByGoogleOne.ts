export default defineShard({
	strategy: async () => {
		const releases = await Promise.all(
			[['x64', 'prod']].map(async ([arch, ap]) => {
				const body = `<?xml version="1.0" encoding="UTF-8"?><request protocol="3.0"><os platform="win" version="10" arch="${arch}" /><app appid="{A1F022B1-145B-4EBF-9752-95B413C837A3}" version="" ap="${ap}"><updatecheck /></app></request>`;
				const manifest = await Anthelion.ky
					.post('https://update.googleapis.com/service/update2', { body })
					.text();
				const base = manifest.match(/codebase="(https:\/\/dl\.google\.com\/[^"]+)"/)?.[1];
				const file =
					manifest.match(/<action [^>]*event="install"[^>]*run="([^"]+)"/) ??
					manifest.match(/<action [^>]*run="([^"]+)"/);
				const version = manifest.match(/<manifest version="([\d.]+)"/)?.[1];
				if (!base || !file || !version) throw new Error(`No update for ${arch}`);
				return { version, link: `${base}${file[1]}` };
			}),
		);

		return { version: releases[0]!.version, data: { links: releases.map(({ link }) => link) } };
	},
	urls: ({ data: { links } }) => links,
});
