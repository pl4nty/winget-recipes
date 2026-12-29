export default defineShard({
	strategy: async () => {
		const page = await Anthelion.ky(
			'https://help.oclc.org/Metadata_Services/CONTENTdm/Project_Client/Project_Client_overview/Download_the_Project_Client',
		).text();
		const {
			groups: [version],
		} = Anthelion.match(page, /Project Client (\d+(?:\.\d+){3})/);
		const {
			groups: [link],
		} = Anthelion.match(page, /href="([^"]*CONTENTdm-Project-Client-\d+\.msi)"/);

		return { version, data: { links: [link] } };
	},
	urls: ({ data: { links } }) => links,
});
