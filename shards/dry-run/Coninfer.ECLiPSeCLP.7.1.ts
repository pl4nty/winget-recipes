export default defineShard({
	strategy: async () => {
		const prefix = 'https://eclipseclp.org/Distribution/Builds/';
		const page = await Anthelion.ky(prefix).text();
		const builds = [...page.matchAll(/href="7\.1_(\d+)\/"/g)]
			.map(([, build]) => Number(build))
			.sort((a, b) => b - a);
		for (const build of builds) {
			const link = `${prefix}7.1_${build}/x86_64_nt/ECLiPSe_7.1_${build}_x86_64_nt.exe`;
			if ((await fetch(link, { method: 'HEAD' })).ok)
				return { version: `7.1 #${build}`, data: { links: [link] } };
		}
		throw new Error('No Windows build found');
	},
	urls: ({ data: { links } }) => links,
});
