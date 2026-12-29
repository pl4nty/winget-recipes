export default defineShard({
	strategy: async () => {
		const date = new Date();
		for (let age = 0; age < 6; age++) {
			const link = `https://download.microsoft.com/download/8/8/0/880BCA75-79DD-466A-927D-1ABF1F5454B0/PBIDesktopSetup-${date.toISOString().slice(0, 7)}_x64.exe`;
			if ((await fetch(link, { method: 'HEAD' })).ok)
				return { version: link, data: { links: [link] } };
			date.setUTCDate(0);
		}
		throw new Error('No recent release');
	},
	version: { source: 'product' },
	urls: ({ data: { links } }) => links,
});
