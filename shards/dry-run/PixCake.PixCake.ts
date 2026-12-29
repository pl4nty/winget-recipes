export default defineShard({
	strategy: async () => {
		const { data } = await Anthelion.ky(
			'https://api.pixcakeai.com/v1/app/update_config?app_type=12&is_manual=1&version=9.2.0-23',
		).json<{ data: { version: string; package_download_url: string } }>();

		return { version: data.version, data: { links: [data.package_download_url] } };
	},
	urls: ({ data: { links } }) => links,
});
