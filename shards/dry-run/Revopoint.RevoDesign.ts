export default defineShard({
	strategy: async () => {
		const response = await fetch('https://www.quicksurface.com/updatecheck/revodesign8.txt');
		const text = (await response.text()).replace(/[^\d|]/g, '');
		const parts = text.split('|');
		if (parts.length !== 4) throw new Error(`Unexpected update file: ${text}`);

		return {
			version: parts.join('.'),
			data: {
				links: [
					`https://www.quicksurface.com/download/revodesign/RevoDesignSetup_x64_${parts.slice(0, 3).join('')}.msi`,
				],
			},
		};
	},
	urls: ({ data: { links } }) => links,
});
