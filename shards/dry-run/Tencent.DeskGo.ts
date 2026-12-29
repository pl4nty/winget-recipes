export default defineShard({
	strategy: async () => {
		const { list } = await Anthelion.ky('https://s.pcmgr.qq.com/tapi/web/searchcgi.php', {
			searchParams: { type: 'search', keyword: '腾讯桌面整理' },
		}).json<{ list: Array<{ SoftID: number | string; xmlInfo: string }> }>();
		const { xmlInfo } = list.find(({ SoftID }) => Number(SoftID) === 23125)!;
		const {
			groups: [version],
		} = Anthelion.match(xmlInfo, /<versionname>([\d.]+)</);
		const {
			groups: [link],
		} = Anthelion.match(xmlInfo, /<url>\s*<!\[CDATA\[(https:[^\]]+)\]\]/);

		return {
			version,
			data: { links: [link.replace(/sw\.pcmgr\.qq\.com\/.+?\/.+?\//, 'webcdn.m.qq.com/')] },
		};
	},
	urls: ({ data: { links } }) => links,
});
