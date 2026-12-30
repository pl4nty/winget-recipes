// The files sit in a folder named after the month of the release date on this page.
export default defineShard({
	strategy: async () => {
		const page = await fetch({
			url: 'https://downloads.teradata.com/download/tools/teradata-tools-and-utilities-windows-installation-package',
			overrides: { Architecture: 'x64' },
		}).then((response) => response.text());
		const {
			captures: { version, date },
		} = Anthelion.match(
			page,
			/(?<version>\d+(?:\.\d+){3})<\/div>\s*<span[^>]*>(?<date>\d+ \w+ \d{4})<\/span>/,
		);

		return { version, data: { month: new Date(`${date} UTC`).toISOString().slice(0, 7) } };
	},
	urls: [
		{
			url: 'https://downloads.teradata.com/sites/default/files/{data.month}/TeradataToolsAndUtilitiesBase__windows_indep.{version}.zip',
			overrides: { Architecture: 'x64' },
		},
	],
});
