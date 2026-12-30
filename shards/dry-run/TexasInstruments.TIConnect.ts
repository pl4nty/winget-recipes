export default defineShard({
	strategy: async () => {
		const page = await fetch(
			'https://education.ti.com/en/software/details/en/14D11109C9F44D55B9BBF65E5A62E7F1/swticonnectsoftwareforwindows.html',
		).then((response) => response.text());
		const links = [...page.matchAll(/(\/-\/media\/TI-Connect(?:_\w\w)?-(\d+(?:\.\d+)+)\.exe)/g)];
		if (!links.length) throw new Error('No TI Connect installer found');

		return {
			version: links[0]![2]!,
			data: { links: [...new Set(links.map((link) => `https://education.ti.com${link[1]}`))] },
		};
	},
	urls: ({ data: { links } }) => links,
});
