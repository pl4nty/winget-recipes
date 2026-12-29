export default defineShard({
	strategy: async () => {
		const installed = '6.9.5';
		let release = { version: installed, version_code: '1639', download_url: '' };
		for (let step = 0; step < 10; step++) {
			const next = await Anthelion.ky('https://rest.enpass.io/enpass/alert/', {
				searchParams: {
					package: 'in.sinew.enpass.win',
					version: release.version,
					version_code: release.version_code,
					language: 'en|us',
				},
			}).json<{ update: boolean } & typeof release>();
			if (!next.update) break;
			release = next;
		}

		return {
			version: `${release.version}.${release.version_code}`,
			data: { links: [release.download_url] },
		};
	},
	urls: ({ data: { links } }) => links,
});
