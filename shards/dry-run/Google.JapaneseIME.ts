export default defineShard({
	strategy: async () => {
		const releases = await Promise.all(
			[['x64', 'external-stable-universal']].map(async ([arch, ap]) => {
				const body = `<?xml version="1.0" encoding="UTF-8"?><request protocol="3.0"><os platform="win" version="10.0.22000" arch="${arch}" /><app appid="{ddccd2a9-025e-4142-bceb-f467b88cf830}" version="" ap="${ap}"><updatecheck /></app></request>`;
				const manifest = await Anthelion.ky
					.post('https://update.googleapis.com/service/update2', { body })
					.text();
				const base = manifest.match(/codebase="(https:\/\/dl\.google\.com\/[^"]+)"/)?.[1];
				const file = manifest.match(/<package [^>]*name="([^"]+)"/);
				const version = manifest.match(/<manifest version="([\d.]+)"/)?.[1];
				if (!base || !file || !version) throw new Error(`No update for ${arch}`);
				return { version, link: `${base}${file[1]}` };
			}),
		);

		return { version: releases[0]!.version, data: { links: releases.map(({ link }) => link) } };
	},
	urls: ({ data: { links } }) => links,
});
