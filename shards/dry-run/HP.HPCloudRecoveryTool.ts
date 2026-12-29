export default defineShard({
	strategy: async () => {
		const {
			groups: [softpaqUrl],
		} = await Anthelion.pageMatch({
			url: 'https://ftp.hp.com/pub/caps-softpaq/CloudRecovery/crsupportedplatform.html',
			regex:
				/href=["'](https:\/\/ftp\.hp\.com\/pub\/softpaq\/sp\d+-\d+\/sp\d+)\.exe["']\s*>\s*Download Cloud Recovery Client\s*<\/a>/i,
		});
		const { version } = await Anthelion.pageMatch({
			url: `${softpaqUrl}.cva`,
			regex: /(?:^|\r?\n)VendorVersion=(\d+(?:\.\d+)+)(?=\r?\n|$)/i,
		});

		return { version, data: { softpaqUrl } };
	},
	urls: ['{data.softpaqUrl}.exe'],
});
