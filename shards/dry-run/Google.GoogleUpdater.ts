export default defineShard({
	strategy: async () => {
		const releases = await Promise.all(
			[['x64', '']].map(async ([arch, ap]) => {
				const body = `<?xml version="1.0" encoding="UTF-8"?><request protocol="3.0" ismachine="0"><os platform="win" version="10.0.22000" /><app appid="{44fc7fe2-65ce-487c-93f4-edee46eeaaab}"><updatecheck /></app></request>`;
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
