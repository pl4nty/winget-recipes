export default defineShard({
	strategy: async () => {
		const releases = await Promise.all(
			[['x64', '']].map(async ([arch, ap]) => {
				const body = `<?xml version="1.0" encoding="UTF-8"?><request protocol="3.0"><os platform="win" version="10" arch="${arch}" /><app appid="{6BBAE539-2232-434A-A4E5-9A33560C6283}" version="" ap="${ap}" cohort="1:fj3:nir@0.5,nj9@0.05,nix@0.25,nj3@0.1"><updatecheck /></app></request>`;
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
