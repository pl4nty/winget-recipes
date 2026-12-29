export default defineShard({
	strategy: async () => {
		const {
			package_info: { down },
		} = await Anthelion.ky(
			'https://www.foxit.com/portal/download/getdownloadform.html?retJson=1&platform=Windows&formId=trial-foxit-sign-suite-pro-individual',
		).json<{ package_info: { down: string } }>();
		const link = new URL(down, 'https://cdn01.foxitsoftware.com').href;

		return {
			version: link,
			data: { links: [link.replace('_Website', '').replace('.exe', '.zip')] },
		};
	},
	version: { source: 'display' },
	urls: ({ data: { links } }) => links,
});
