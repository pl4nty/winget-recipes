export default defineShard({
	strategy: async () => {
		const releases = await Promise.all(
			[
				['x86', 'x86'],
				['x64', 'x64'],
				['arm64', 'arm64'],
			].map(async ([arch, ap]) => {
				const body = `<?xml version="1.0" encoding="UTF-8"?><request protocol="3.0"><os platform="win" version="10.0.22000" arch="${arch}" /><app appid="{401C381F-E0DE-4B85-8BD8-3F3F14FBDA57}" version="" ap="${ap}"><updatecheck /></app></request>`;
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
